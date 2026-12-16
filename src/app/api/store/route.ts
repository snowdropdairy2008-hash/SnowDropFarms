import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import {
  DEFAULT_STORE_DATA,
  DairyStoreData,
  enrichProductsAboutMatter,
} from "@/data/dairyConfig";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "store.json");

async function readStoreFile(): Promise<DairyStoreData> {
  try {
    const raw = await fs.readFile(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DairyStoreData>;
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
}

async function writeStoreFile(data: DairyStoreData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const data = await readStoreFile();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<DairyStoreData>;
    const current = await readStoreFile();

    const updated: DairyStoreData = {
      banners: Array.isArray(body.banners) ? body.banners : current.banners,
      pincodes: body.pincodes ?? current.pincodes,
      products: Array.isArray(body.products) ? body.products : current.products,
      contactCount:
        typeof body.contactCount === "number"
          ? body.contactCount
          : current.contactCount,
      contactSubmissions: Array.isArray(body.contactSubmissions)
        ? body.contactSubmissions
        : current.contactSubmissions,
    };

    try {
      await writeStoreFile(updated);
    } catch {
      // Read-only filesystem fallback (e.g., serverless edge)
    }

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json(
      { error: "Invalid store payload" },
      { status: 400 }
    );
  }
}
