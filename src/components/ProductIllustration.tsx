import React from "react";
import { IllustrationType } from "@/data/dairyConfig";

interface ProductIllustrationProps {
  type: IllustrationType;
  imageUrl?: string;
  alt?: string;
  className?: string;
}

export function ProductIllustration({
  type,
  imageUrl,
  alt = "Dairy product",
  className = "h-36 w-36",
}: ProductIllustrationProps) {
  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={alt}
        className={`${className} rounded-2xl object-contain`}
      />
    );
  }

  switch (type) {
    case "a2-milk":
    case "buffalo-milk":
    case "toned-milk": {
      const capColor =
        type === "a2-milk"
          ? "#D97706"
          : type === "buffalo-milk"
          ? "#145209"
          : "#2E8B14";
      const bandColor =
        type === "a2-milk"
          ? "#FEF3C7"
          : type === "buffalo-milk"
          ? "#EBF5E6"
          : "#E0F2FE";
      const badgeLabel =
        type === "a2-milk" ? "A2" : type === "buffalo-milk" ? "6.5%" : "3.0%";

      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#EBF5E6" />
          <ellipse cx="80" cy="140" rx="34" ry="7" fill="#1B6B0D" fillOpacity="0.14" />
          {/* Leaves behind bottle */}
          <path
            d="M42 110C30 98 30 80 42 70C50 82 50 98 42 110Z"
            fill="#2E8B14"
            fillOpacity="0.35"
          />
          <path
            d="M118 112C130 100 130 82 118 72C110 84 110 100 118 112Z"
            fill="#1B6B0D"
            fillOpacity="0.3"
          />
          {/* Bottle Glass Body */}
          <path
            d="M66 36H94L97 52C106 60 110 70 110 82V128C110 133.5 105.5 138 100 138H60C54.5 138 50 133.5 50 128V82C50 70 54 60 63 52L66 36Z"
            fill="#FFFFFF"
            stroke="#1B6B0D"
            strokeWidth="2.5"
          />
          {/* Milk Fill */}
          <path
            d="M53 76C63 72 72 80 80 76C89 72 98 78 107 75V127C107 131.5 103.5 135 99 135H61C56.5 135 53 131.5 53 127V76Z"
            fill="#FAFAF7"
          />
          {/* Label Band */}
          <rect
            x="53"
            y="84"
            width="54"
            height="34"
            rx="4"
            fill={bandColor}
            stroke="#1B6B0D"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          {/* Milk Drop Icon on Label */}
          <path
            d="M80 91C80 91 72 100 72 105.5C72 109.9 75.6 113.5 80 113.5C84.4 113.5 88 109.9 88 105.5C88 100 80 91 80 91Z"
            fill={capColor}
          />
          <text
            x="80"
            y="107"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.5"
            fontWeight="700"
          >
            {badgeLabel}
          </text>
          {/* Bottle Cap */}
          <rect
            x="63"
            y="24"
            width="34"
            height="13"
            rx="4"
            fill={capColor}
            stroke="#145209"
            strokeWidth="2"
          />
          <path d="M68 24V37" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
          {/* Glass Shine */}
          <path
            d="M58 76V122"
            stroke="#2E8B14"
            strokeOpacity="0.18"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    case "clay-curd":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#FEF3C7" fillOpacity="0.65" />
          <ellipse cx="80" cy="136" rx="44" ry="8" fill="#9A3412" fillOpacity="0.15" />
          {/* Wooden Spoon */}
          <path
            d="M98 40L114 26C117 24 121 27 119 31L103 48L98 40Z"
            fill="#D97706"
          />
          <path
            d="M101 44L82 72"
            stroke="#B45309"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Terracotta Pot Body */}
          <path
            d="M42 74C36 86 38 112 52 126C60 133 100 133 108 126C122 112 124 86 118 74H42Z"
            fill="#C26D47"
            stroke="#7C2D12"
            strokeWidth="2.5"
          />
          {/* Pot Rim */}
          <ellipse
            cx="80"
            cy="72"
            rx="40"
            ry="11"
            fill="#DC8860"
            stroke="#7C2D12"
            strokeWidth="2.5"
          />
          {/* Creamy Curd Inside */}
          <ellipse cx="80" cy="72" rx="34" ry="8" fill="#FAFAF7" />
          <path
            d="M55 71C64 66 74 74 84 70C92 67 100 71 106 72"
            stroke="#E5E7EB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Decorative Rim Band */}
          <path
            d="M44 92C56 97 104 97 116 92"
            stroke="#F3EFE6"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {/* Fresh Leaf Accent */}
          <path
            d="M36 122C26 112 28 96 40 94C44 104 42 114 36 122Z"
            fill="#1B6B0D"
          />
        </svg>
      );

    case "buttermilk":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#EBF5E6" />
          <ellipse cx="80" cy="138" rx="38" ry="7" fill="#1B6B0D" fillOpacity="0.15" />
          {/* Tall Glass */}
          <path
            d="M52 46H108L100 130C99.5 134 96 137 92 137H68C64 137 60.5 134 60 130L52 46Z"
            fill="#FFFFFF"
            stroke="#1B6B0D"
            strokeWidth="2.5"
          />
          {/* Frothy Buttermilk */}
          <path
            d="M55 62C65 57 74 64 82 60C90 56 98 63 105 60L98 128C97.6 131 95 133 92 133H68C65 133 62.4 131 62 128L55 62Z"
            fill="#F3EFE6"
          />
          {/* Froth Bubbles & Jeera Specks */}
          <circle cx="69" cy="68" r="2.5" fill="#FFFFFF" />
          <circle cx="82" cy="65" r="3" fill="#FFFFFF" />
          <circle cx="93" cy="69" r="2" fill="#FFFFFF" />
          <circle cx="75" cy="82" r="1.3" fill="#78350F" />
          <circle cx="87" cy="94" r="1.4" fill="#78350F" />
          <circle cx="71" cy="103" r="1.2" fill="#78350F" />
          {/* Mint / Curry Leaf Garnish */}
          <path
            d="M78 58C72 44 82 34 94 36C92 48 86 56 78 58Z"
            fill="#2E8B14"
            stroke="#145209"
            strokeWidth="1.5"
          />
          <path
            d="M76 58C64 52 60 40 68 32C76 38 78 48 76 58Z"
            fill="#1B6B0D"
          />
          {/* Eco Straw */}
          <path
            d="M96 62L108 26L117 24"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "bilona-ghee":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#FEF3C7" />
          <ellipse cx="80" cy="138" rx="40" ry="7" fill="#D97706" fillOpacity="0.2" />
          {/* Glass Jar */}
          <rect
            x="46"
            y="50"
            width="68"
            height="84"
            rx="14"
            fill="#FFFBEB"
            stroke="#B45309"
            strokeWidth="2.5"
          />
          {/* Golden Ghee Fill */}
          <rect
            x="50"
            y="64"
            width="60"
            height="66"
            rx="10"
            fill="#F59E0B"
            fillOpacity="0.9"
          />
          {/* Danedar Granules */}
          <circle cx="64" cy="116" r="2.2" fill="#FDE68A" />
          <circle cx="78" cy="120" r="2.5" fill="#FDE68A" />
          <circle cx="94" cy="114" r="2" fill="#FDE68A" />
          <circle cx="86" cy="108" r="1.8" fill="#FEF3C7" />
          {/* Jar Label */}
          <rect
            x="54"
            y="76"
            width="52"
            height="30"
            rx="6"
            fill="#FAFAF7"
            stroke="#1B6B0D"
            strokeWidth="1.5"
          />
          <text
            x="80"
            y="90"
            textAnchor="middle"
            fill="#145209"
            fontSize="8.5"
            fontWeight="800"
          >
            A2 BILONA
          </text>
          <text
            x="80"
            y="100"
            textAnchor="middle"
            fill="#D97706"
            fontSize="7"
            fontWeight="700"
          >
            PURE GHEE
          </text>
          {/* Jar Lid */}
          <rect
            x="52"
            y="34"
            width="56"
            height="16"
            rx="5"
            fill="#1B6B0D"
            stroke="#145209"
            strokeWidth="2"
          />
          <path
            d="M58 38H102"
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "white-butter":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#EBF5E6" />
          <ellipse cx="80" cy="134" rx="46" ry="8" fill="#1B6B0D" fillOpacity="0.14" />
          {/* Ceramic Bowl */}
          <path
            d="M34 86H126C124 114 106 128 80 128C54 128 36 114 34 86Z"
            fill="#1B6B0D"
            stroke="#145209"
            strokeWidth="2.5"
          />
          <path
            d="M44 98H116"
            stroke="#EBF5E6"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          {/* Whipped White Makkhan Dome */}
          <path
            d="M44 86C44 68 58 56 80 56C102 56 116 68 116 86H44Z"
            fill="#FFFFFF"
            stroke="#D1D5DB"
            strokeWidth="2"
          />
          {/* Swirl Peak */}
          <path
            d="M74 56C72 46 82 40 88 46C92 50 86 58 80 60"
            fill="#FAFAF7"
            stroke="#D1D5DB"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Butter Curl Highlight */}
          <path
            d="M58 76C66 70 76 74 86 70"
            stroke="#E5E7EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Fresh Herb Leaf */}
          <path
            d="M110 74C116 62 128 60 130 70C122 76 116 76 110 74Z"
            fill="#2E8B14"
          />
        </svg>
      );

    case "malai-paneer":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="84" r="62" fill="#EBF5E6" />
          {/* Banana Leaf Base */}
          <path
            d="M24 114C42 94 118 94 136 114C118 134 42 134 24 114Z"
            fill="#2E8B14"
            stroke="#145209"
            strokeWidth="2"
          />
          <path d="M32 114H128" stroke="#EBF5E6" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Main Paneer Block */}
          <path
            d="M46 64L86 50L116 64V104L76 118L46 104V64Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          {/* Top Face */}
          <path
            d="M46 64L86 50L116 64L76 78L46 64Z"
            fill="#FAFAF7"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          {/* Right Shade Face */}
          <path d="M76 78L116 64V104L76 118V78Z" fill="#F3EFE6" />
          {/* Cut Paneer Cube Beside It */}
          <path
            d="M34 94L50 88L62 94V112L46 118L34 112V94Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.8"
          />
          <path d="M46 100L62 94V112L46 118V100Z" fill="#F3EFE6" />
        </svg>
      );
  }
}
