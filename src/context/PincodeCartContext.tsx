"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ContactSubmission,
  DEFAULT_STORE_DATA,
  DairyProduct,
  DairyStoreData,
  DeliveryFrequency,
  HomeBannerItem,
  IllustrationType,
  enrichProductsAboutMatter,
} from "@/data/dairyConfig";

export interface VerifiedLocation {
  pincode: string;
  areaName: string;
  verifiedAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  category: string;
  packLabel: string;
  unitPrice: number;
  quantity: number;
  frequency: DeliveryFrequency;
  illustrationType: IllustrationType;
  imageUrl?: string;
}

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  items: CartItem[];
  totalAmount: number;
  customerName: string;
  phone: string;
  pincode: string;
  areaName: string;
  address: string;
  notes?: string;
  whatsappMessage: string;
  createdAt: string;
}

export interface VerifyResult {
  serviceable: boolean;
  pincode: string;
  areaName?: string;
}

interface PincodeCartContextValue {
  isHydrated: boolean;
  store: DairyStoreData;
  verifiedLocation: VerifiedLocation | null;
  isPincodePopupOpen: boolean;
  hasPendingCartItem: boolean;
  pincodeError: string | null;
  lastDismissedAt: number;
  verifiedToast: string | null;
  openPincodePopup: () => void;
  closePincodePopup: () => void;
  verifyPincode: (rawPincode: string) => VerifyResult;
  clearVerifiedLocation: () => void;
  clearVerifiedToast: () => void;
  cart: CartItem[];
  orders: CustomerOrder[];
  totalItems: number;
  estimatedTotal: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "key">) => boolean;
  updateItemQuantity: (key: string, delta: number) => void;
  updateItemFrequency: (key: string, frequency: DeliveryFrequency) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeOrder: (
    orderData: Omit<CustomerOrder, "id" | "orderNumber" | "createdAt">
  ) => CustomerOrder;
  reorderItems: (items: CartItem[]) => boolean;
  // Admin & Contact mutations
  updateBanners: (banners: HomeBannerItem[]) => Promise<void>;
  upsertPincode: (pincode: string, areaName: string) => Promise<void>;
  deletePincode: (pincode: string) => Promise<void>;
  updateProduct: (product: DairyProduct) => Promise<void>;
  addProduct: (product: DairyProduct) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  recordContactSubmission: (
    submission: Omit<ContactSubmission, "id" | "createdAt">
  ) => Promise<void>;
  resetStoreToDefaults: () => Promise<void>;
}

const LOCATION_STORAGE_KEY = "hdd_verified_location_v2";
const CART_STORAGE_KEY = "hdd_dairy_selection_v2";
const ORDERS_STORAGE_KEY = "hdd_my_orders_v1";
const STORE_STORAGE_KEY = "hdd_admin_store_v10";
const STORAGE_CHANGE_EVENT = "hdd-local-storage-change";

const emptySubscribe = () => () => {};

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_CHANGE_EVENT, callback);
  };
}

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
    window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

async function persistStoreToApi(nextStore: DairyStoreData): Promise<void> {
  writeStorage(STORE_STORAGE_KEY, JSON.stringify(nextStore));
  try {
    await fetch("/api/store", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextStore),
    });
  } catch {
    // Fallback gracefully if offline
  }
}

const PincodeCartContext = createContext<PincodeCartContextValue | undefined>(
  undefined
);

function mergeCartItems(
  currentCart: CartItem[],
  incoming: Omit<CartItem, "key">[]
): CartItem[] {
  const nextCart = [...currentCart];
  for (const item of incoming) {
    const key = `${item.productId}__${item.packLabel}__${item.frequency}`;
    const existingIdx = nextCart.findIndex((entry) => entry.key === key);
    if (existingIdx >= 0) {
      nextCart[existingIdx] = {
        ...nextCart[existingIdx],
        quantity: nextCart[existingIdx].quantity + item.quantity,
      };
    } else {
      nextCart.push({ ...item, key });
    }
  }
  return nextCart;
}

export function PincodeCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const locationRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorage(LOCATION_STORAGE_KEY),
    () => null
  );

  const cartRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorage(CART_STORAGE_KEY),
    () => null
  );

  const ordersRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorage(ORDERS_STORAGE_KEY),
    () => null
  );

  const storeRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorage(STORE_STORAGE_KEY),
    () => null
  );

  const [isPincodePopupOpen, setPincodePopupOpen] = useState(false);
  const [pendingCartItems, setPendingCartItems] = useState<
    Omit<CartItem, "key">[]
  >([]);
  const [pincodeError, setPincodeError] = useState<string | null>(null);
  const [lastDismissedAt, setLastDismissedAt] = useState(0);
  const [verifiedToast, setVerifiedToast] = useState<string | null>(null);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // Sync latest server-side store on initial load
  useEffect(() => {
    let active = true;
    fetch("/api/store", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DairyStoreData | null) => {
        if (!active || !data) return;
        const local = readStorage(STORE_STORAGE_KEY);
        // Prefer server store if no local override or if server has newer contact count
        if (!local) {
          writeStorage(STORE_STORAGE_KEY, JSON.stringify(data));
        } else {
          try {
            const parsedLocal = JSON.parse(local) as DairyStoreData;
            if ((data.contactCount ?? 0) > (parsedLocal.contactCount ?? 0)) {
              writeStorage(STORE_STORAGE_KEY, JSON.stringify(data));
            }
          } catch {
            writeStorage(STORE_STORAGE_KEY, JSON.stringify(data));
          }
        }
      })
      .catch(() => {
        // Ignore network error
      });
    return () => {
      active = false;
    };
  }, []);

  const store = useMemo<DairyStoreData>(() => {
    if (!isHydrated || !storeRaw) return DEFAULT_STORE_DATA;
    try {
      const parsed = JSON.parse(storeRaw) as Partial<DairyStoreData>;
      return {
        banners:
          Array.isArray(parsed.banners) && parsed.banners.length > 0
            ? parsed.banners
            : DEFAULT_STORE_DATA.banners,
        pincodes: parsed.pincodes ?? DEFAULT_STORE_DATA.pincodes,
        products:
          Array.isArray(parsed.products) && parsed.products.length > 0
            ? enrichProductsAboutMatter(parsed.products)
            : DEFAULT_STORE_DATA.products,
        contactCount:
          typeof parsed.contactCount === "number" ? parsed.contactCount : 0,
        contactSubmissions: Array.isArray(parsed.contactSubmissions)
          ? parsed.contactSubmissions
          : [],
      };
    } catch {
      return DEFAULT_STORE_DATA;
    }
  }, [isHydrated, storeRaw]);

  const verifiedLocation = useMemo<VerifiedLocation | null>(() => {
    if (!isHydrated || !locationRaw) return null;
    try {
      const parsed = JSON.parse(locationRaw) as Partial<VerifiedLocation>;
      if (
        parsed?.pincode &&
        store.pincodes[parsed.pincode] &&
        parsed.verifiedAt
      ) {
        return {
          pincode: parsed.pincode,
          areaName: store.pincodes[parsed.pincode],
          verifiedAt: parsed.verifiedAt,
        };
      }
    } catch {
      // Ignore malformed storage entry
    }
    return null;
  }, [isHydrated, locationRaw, store.pincodes]);

  const cart = useMemo<CartItem[]>(() => {
    if (!isHydrated || !cartRaw) return [];
    try {
      const parsed = JSON.parse(cartRaw);
      if (Array.isArray(parsed)) {
        return parsed as CartItem[];
      }
    } catch {
      // Ignore malformed storage entry
    }
    return [];
  }, [isHydrated, cartRaw]);

  const orders = useMemo<CustomerOrder[]>(() => {
    if (!isHydrated || !ordersRaw) return [];
    try {
      const parsed = JSON.parse(ordersRaw);
      if (Array.isArray(parsed)) {
        return parsed as CustomerOrder[];
      }
    } catch {
      // Ignore malformed storage entry
    }
    return [];
  }, [isHydrated, ordersRaw]);

  const openPincodePopup = useCallback(() => {
    setPendingCartItems([]);
    setPincodeError(null);
    setPincodePopupOpen(true);
  }, []);

  const closePincodePopup = useCallback(() => {
    setPendingCartItems([]);
    setPincodePopupOpen(false);
    setLastDismissedAt(Date.now());
  }, []);

  const verifyPincode = useCallback(
    (rawPincode: string): VerifyResult => {
      const cleaned = rawPincode.replace(/\D/g, "").slice(0, 6);
      const areaName = store.pincodes[cleaned];

      if (areaName) {
        const nextLocation: VerifiedLocation = {
          pincode: cleaned,
          areaName,
          verifiedAt: new Date().toISOString(),
        };
        writeStorage(LOCATION_STORAGE_KEY, JSON.stringify(nextLocation));
        if (pendingCartItems.length > 0) {
          const nextCart = mergeCartItems(cart, pendingCartItems);
          writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
          const addedMsg =
            pendingCartItems.length === 1
              ? `Delivery available in ${areaName} (${cleaned})! "${pendingCartItems[0].productName}" added to your Selection.`
              : `Delivery available in ${areaName} (${cleaned})! Items added to your Selection.`;
          setPendingCartItems([]);
          setVerifiedToast(addedMsg);
        } else {
          setVerifiedToast(
            `Delivery available! Serving ${areaName} (${cleaned}) every morning.`
          );
        }
        setPincodeError(null);
        setPincodePopupOpen(false);
        return { serviceable: true, pincode: cleaned, areaName };
      }

      writeStorage(LOCATION_STORAGE_KEY, null);
      setPincodeError("Delivery not available to your location.");
      return { serviceable: false, pincode: cleaned };
    },
    [store.pincodes, pendingCartItems, cart]
  );

  const clearVerifiedLocation = useCallback(() => {
    writeStorage(LOCATION_STORAGE_KEY, null);
    setPincodeError(null);
  }, []);

  const clearVerifiedToast = useCallback(() => {
    setVerifiedToast(null);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "key">): boolean => {
      if (!verifiedLocation) {
        setPendingCartItems([item]);
        setPincodeError(null);
        setPincodePopupOpen(true);
        return false;
      }
      const nextCart = mergeCartItems(cart, [item]);
      writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
      return true;
    },
    [cart, verifiedLocation]
  );

  const updateItemQuantity = useCallback(
    (key: string, delta: number) => {
      const nextCart = cart
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0);
      writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
    },
    [cart]
  );

  const updateItemFrequency = useCallback(
    (key: string, nextFrequency: DeliveryFrequency) => {
      const target = cart.find((entry) => entry.key === key);
      if (!target || target.frequency === nextFrequency) return;

      const newKey = `${target.productId}__${target.packLabel}__${nextFrequency}`;
      const existingWithNewKey = cart.find((entry) => entry.key === newKey);

      const nextCart = existingWithNewKey
        ? cart
            .filter((entry) => entry.key !== key)
            .map((entry) =>
              entry.key === newKey
                ? { ...entry, quantity: entry.quantity + target.quantity }
                : entry
            )
        : cart.map((entry) =>
            entry.key === key
              ? { ...entry, key: newKey, frequency: nextFrequency }
              : entry
          );

      writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
    },
    [cart]
  );

  const removeItem = useCallback(
    (key: string) => {
      const nextCart = cart.filter((entry) => entry.key !== key);
      writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
    },
    [cart]
  );

  const clearCart = useCallback(() => {
    writeStorage(CART_STORAGE_KEY, JSON.stringify([]));
  }, []);

  const placeOrder = useCallback(
    (
      orderData: Omit<CustomerOrder, "id" | "orderNumber" | "createdAt">
    ): CustomerOrder => {
      const nextNum = 1001 + orders.length;
      const newOrder: CustomerOrder = {
        ...orderData,
        id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        orderNumber: `SDF-${nextNum}`,
        createdAt: new Date().toISOString(),
      };
      const nextOrders = [newOrder, ...orders];
      writeStorage(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
      writeStorage(CART_STORAGE_KEY, JSON.stringify([]));
      return newOrder;
    },
    [orders]
  );

  const reorderItems = useCallback(
    (itemsToCopy: CartItem[]): boolean => {
      if (!verifiedLocation) {
        setPendingCartItems(itemsToCopy);
        setPincodeError(null);
        setPincodePopupOpen(true);
        return false;
      }
      const nextCart = mergeCartItems(cart, itemsToCopy);
      writeStorage(CART_STORAGE_KEY, JSON.stringify(nextCart));
      return true;
    },
    [cart, verifiedLocation]
  );

  // Admin & Contact Store Mutations
  const updateBanners = useCallback(
    async (banners: HomeBannerItem[]) => {
      await persistStoreToApi({ ...store, banners });
    },
    [store]
  );

  const upsertPincode = useCallback(
    async (pincode: string, areaName: string) => {
      const cleaned = pincode.replace(/\D/g, "").slice(0, 6);
      if (cleaned.length !== 6 || !areaName.trim()) return;
      const nextPincodes = {
        ...store.pincodes,
        [cleaned]: areaName.trim(),
      };
      await persistStoreToApi({ ...store, pincodes: nextPincodes });
    },
    [store]
  );

  const deletePincode = useCallback(
    async (pincode: string) => {
      const nextPincodes = { ...store.pincodes };
      delete nextPincodes[pincode];
      await persistStoreToApi({ ...store, pincodes: nextPincodes });
    },
    [store]
  );

  const updateProduct = useCallback(
    async (updatedProduct: DairyProduct) => {
      const nextProducts = store.products.map((p) =>
        p.id === updatedProduct.id ? updatedProduct : p
      );
      await persistStoreToApi({ ...store, products: nextProducts });
    },
    [store]
  );

  const addProduct = useCallback(
    async (newProduct: DairyProduct) => {
      const nextProducts = [...store.products, newProduct];
      await persistStoreToApi({ ...store, products: nextProducts });
    },
    [store]
  );

  const deleteProduct = useCallback(
    async (productId: string) => {
      const nextProducts = store.products.filter((p) => p.id !== productId);
      await persistStoreToApi({ ...store, products: nextProducts });
    },
    [store]
  );

  const recordContactSubmission = useCallback(
    async (submission: Omit<ContactSubmission, "id" | "createdAt">) => {
      const entry: ContactSubmission = {
        ...submission,
        id: `inq-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      const nextStore: DairyStoreData = {
        ...store,
        contactCount: store.contactCount + 1,
        contactSubmissions: [entry, ...store.contactSubmissions].slice(0, 100),
      };
      await persistStoreToApi(nextStore);
    },
    [store]
  );

  const resetStoreToDefaults = useCallback(async () => {
    await persistStoreToApi(DEFAULT_STORE_DATA);
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const estimatedTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = useMemo<PincodeCartContextValue>(
    () => ({
      isHydrated,
      store,
      verifiedLocation,
      isPincodePopupOpen,
      hasPendingCartItem: pendingCartItems.length > 0,
      pincodeError,
      lastDismissedAt,
      verifiedToast,
      openPincodePopup,
      closePincodePopup,
      verifyPincode,
      clearVerifiedLocation,
      clearVerifiedToast,
      cart,
      orders,
      totalItems,
      estimatedTotal,
      isDrawerOpen,
      setDrawerOpen,
      addToCart,
      updateItemQuantity,
      updateItemFrequency,
      removeItem,
      clearCart,
      placeOrder,
      reorderItems,
      updateBanners,
      upsertPincode,
      deletePincode,
      updateProduct,
      addProduct,
      deleteProduct,
      recordContactSubmission,
      resetStoreToDefaults,
    }),
    [
      isHydrated,
      store,
      verifiedLocation,
      isPincodePopupOpen,
      pendingCartItems.length,
      pincodeError,
      lastDismissedAt,
      verifiedToast,
      openPincodePopup,
      closePincodePopup,
      verifyPincode,
      clearVerifiedLocation,
      clearVerifiedToast,
      cart,
      orders,
      totalItems,
      estimatedTotal,
      isDrawerOpen,
      addToCart,
      updateItemQuantity,
      updateItemFrequency,
      removeItem,
      clearCart,
      placeOrder,
      reorderItems,
      updateBanners,
      upsertPincode,
      deletePincode,
      updateProduct,
      addProduct,
      deleteProduct,
      recordContactSubmission,
      resetStoreToDefaults,
    ]
  );

  return (
    <PincodeCartContext.Provider value={value}>
      {children}
    </PincodeCartContext.Provider>
  );
}

export function usePincodeCart(): PincodeCartContextValue {
  const ctx = useContext(PincodeCartContext);
  if (!ctx) {
    throw new Error("usePincodeCart must be used within a PincodeCartProvider");
  }
  return ctx;
}
