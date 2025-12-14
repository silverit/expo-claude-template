import { toNumber, round, get, isString } from "utils/lodash";
import { getLocales } from "expo-localization";

// Cache locale info để tránh tính toán lại
let cachedLocaleInfo: {
  locale: string;
  thousandsSeparator: string;
  decimalSeparator: string;
  currencyPosition: "before" | "after";
} | null = null;

export const getLocaleInfo = () => {
  if (cachedLocaleInfo) return cachedLocaleInfo;

  const locales = getLocales();
  const locale = locales[0]?.languageTag || "en-US";

  // Detect separators từ system
  const testNumber = 1234.5;
  const formatted = testNumber.toLocaleString(locale);

  // Tìm decimal separator và thousands separator từ locale
  const decimalSeparator = get(locales, "0.decimalSeparator", ",");
  const thousandsSeparator = get(locales, "0.digitGroupingSeparator", ".");

  // Detect currency position (EUR, USD trước, VND sau)
  const currencyPosition =
    locale.includes("vi") || locale.includes("VN") ? "after" : "before";

  cachedLocaleInfo = {
    locale,
    thousandsSeparator,
    decimalSeparator,
    currencyPosition,
  };

  return cachedLocaleInfo;
};

export const normalizeNumber = (num: any, fromDB: boolean = false): number => {
  if (!num) return 0;

  const { thousandsSeparator, decimalSeparator } = getLocaleInfo();
  let currNum = 0;
  if (fromDB && isString(num)) {
    num = num?.replace(".", decimalSeparator);
  }
  try {
    // Convert input về format chuẩn (dấu . làm decimal)
    const numStr = num
      .toString()
      .replace(new RegExp(`\\${thousandsSeparator}`, "g"), "") // Remove thousands separator
      .replace(new RegExp(`\\${decimalSeparator}`, "g"), "."); // Convert decimal separator to standard

    currNum = toNumber(numStr);
  } catch (error) {
    console.warn("Error normalizing number:", error);
  }

  if (!currNum && currNum !== 0) return 0;
  return round(currNum, 2); // Tăng precision lên 2 decimal places
};

export const formatDisplayNumber = (
  num: any,
  options?: {
    decimals?: number;
    showDecimals?: boolean;
  }
): string => {
  const { decimals = 2, showDecimals = false } = options || {};
  const { locale, thousandsSeparator, decimalSeparator } = getLocaleInfo();
  const normalizedNum = normalizeNumber(num);

  // Sử dụng toLocaleString với options để đảm bảo đúng định dạng
  const formatted = normalizedNum.toLocaleString(locale, {
    minimumFractionDigits: showDecimals ? decimals : 0,
    maximumFractionDigits: decimals,
  });

  // Kiểm tra và đảm bảo sử dụng đúng dấu phân cách từ locale
  return formatted
    .replace(/,/g, "#") // Tạm thay thế dấu phẩy
    .replace(/\./g, decimalSeparator) // Thay dấu chấm bằng decimal separator
    .replace(/#/g, thousandsSeparator); // Thay dấu tạm bằng thousands separator
};

export const formatNumber = (
  num: any,
  unit?: string,
  options?: {
    fromDB?: boolean;
    decimals?: number;
    showDecimals?: boolean;
  }
): string => {
  const { decimals = 2, showDecimals = false, fromDB = true } = options || {};
  const { locale } = getLocaleInfo();
  console.log("@@@ num", num);
  const normalizedNum = normalizeNumber(num, fromDB);

  // Format số theo locale của thiết bị
  const formatted = normalizedNum.toLocaleString(locale, {
    minimumFractionDigits: showDecimals ? decimals : 0,
    maximumFractionDigits: decimals,
  });

  // Nếu không có unit, chỉ trả về số
  if (!unit) {
    return formatted;
  }

  // Handle unit symbol mapping và positioning
  const unitMap: Record<
    string,
    { symbol: string; position: "before" | "after" }
  > = {
    // Currency units
    đ: { symbol: "₫", position: "after" },
    vnd: { symbol: "₫", position: "after" },
    usd: { symbol: "$", position: "before" },
    eur: { symbol: "€", position: "before" },
    $: { symbol: "$", position: "before" },
    "€": { symbol: "€", position: "before" },

    // Weight units
    kg: { symbol: "kg", position: "after" },
    g: { symbol: "g", position: "after" },
    lb: { symbol: "lb", position: "after" },
    oz: { symbol: "oz", position: "after" },

    // Length units
    m: { symbol: "m", position: "after" },
    cm: { symbol: "cm", position: "after" },
    mm: { symbol: "mm", position: "after" },
    km: { symbol: "km", position: "after" },
    ft: { symbol: "ft", position: "after" },
    in: { symbol: "in", position: "after" },

    // Volume units
    l: { symbol: "L", position: "after" },
    ml: { symbol: "mL", position: "after" },

    // Percentage
    "%": { symbol: "%", position: "after" },
    percent: { symbol: "%", position: "after" },
  };

  const unitInfo = unitMap[unit.toLowerCase()];

  if (unitInfo) {
    const { symbol, position } = unitInfo;
    if (position === "before") {
      return `${symbol}${formatted}`;
    } else {
      return `${formatted} ${symbol}`;
    }
  }

  // Fallback: sử dụng unit position từ locale (chủ yếu cho currency)
  const { currencyPosition } = getLocaleInfo();
  if (currencyPosition === "before") {
    return `${unit}${formatted}`;
  } else {
    return `${formatted} ${unit}`;
  }
};

// Backward compatibility - giữ lại formatPrice
export const formatPrice = (
  num: any,
  currency = "đ",
  options?: {
    decimals?: number;
    showDecimals?: boolean;
  }
): string => {
  return formatNumber(num, currency, options);
};

export const parsePriceString = (priceStr: any): string => {
  if (!priceStr) return "0";

  const { thousandsSeparator, decimalSeparator } = getLocaleInfo();

  // Remove currency symbols và whitespace
  const cleaned = priceStr
    .toString()
    .replace(/[^\d\.,\s]/g, "") // Chỉ giữ số, dấu phẩy, chấm, space
    .trim();

  // Convert về format chuẩn
  const standardFormat = cleaned
    .replace(new RegExp(`\\${thousandsSeparator}`, "g"), "") // Remove thousands separator
    .replace(new RegExp(`\\${decimalSeparator}`, "g"), "."); // Convert decimal to standard

  return standardFormat || "0";
};

// Utility functions cho input validation
export const isValidNumberInput = (input: string): boolean => {
  const { thousandsSeparator, decimalSeparator } = getLocaleInfo();

  // Regex pattern cho số hợp lệ theo locale
  const pattern = new RegExp(
    `^\\d{1,3}(\\${thousandsSeparator}\\d{3})*(\\${decimalSeparator}\\d{0,2})?$`
  );

  return pattern.test(input.trim());
};

export const formatInputNumber = (input: string): string => {
  if (!input) return "";
  const { thousandsSeparator, decimalSeparator } = getLocaleInfo();

  // Remove tất cả ký tự không phải số, thousands separator, decimal separator
  const cleaned = input.replace(
    new RegExp(`[^\\d\\${thousandsSeparator}\\${decimalSeparator}]`, "g"),
    ""
  );

  // Split thành phần nguyên và thập phân
  const parts = cleaned.split(decimalSeparator);
  const integerPart = parts[0] || "";
  const decimalPart = parts[1] || "";

  // Format phần nguyên với thousands separator
  const formattedInteger = integerPart
    .replace(new RegExp(`\\${thousandsSeparator}`, "g"), "")
    .replace(/(\d)(?=(\d{3})+(?!\d))/g, `$1${thousandsSeparator}`);

  // Combine lại
  if (decimalPart !== undefined && parts.length > 1) {
    return `${formattedInteger}${decimalSeparator}${decimalPart.slice(0, 2)}`;
  }

  return formattedInteger;
};

// Reset cache (useful cho testing hoặc khi user thay đổi locale)
export const resetLocaleCache = () => {
  cachedLocaleInfo = null;
};

export const convertMoneyToWords = (amount: number | string): string => {
  if (amount === 0 || amount === "0") return "Không đồng";

  // Chuyển đổi sang số và làm tròn
  const num = Math.floor(Number(amount));
  if (isNaN(num) || num < 0) return "";

  const ones = [
    "",
    "một",
    "hai",
    "ba",
    "bốn",
    "năm",
    "sáu",
    "bảy",
    "tám",
    "chín",
  ];
  const tens = [
    "",
    "",
    "hai mươi",
    "ba mươi",
    "bốn mươi",
    "năm mươi",
    "sáu mươi",
    "bảy mươi",
    "tám mươi",
    "chín mươi",
  ];
  const scales = ["", "nghìn", "triệu", "tỷ"];

  // Hàm đọc số có 3 chữ số
  const readHundreds = (n: number, isHighestGroup: boolean = false): string => {
    if (n === 0) return "";

    let result = "";
    const hundreds = Math.floor(n / 100);
    const remainder = n % 100;
    const tensDigit = Math.floor(remainder / 10);
    const onesDigit = remainder % 10;

    // Đọc hàng trăm
    if (hundreds > 0) {
      result += ones[hundreds] + " trăm";
    } else if (!isHighestGroup && n < 100 && n > 0) {
      // Nhóm không có hàng trăm nhưng có giá trị (như 30 trong 102030456789)
      result += "không trăm";
    }

    // Đọc hàng chục và đơn vị
    if (remainder > 0) {
      if (result !== "") result += " ";

      if (tensDigit === 0 && onesDigit > 0) {
        // Trường hợp 0X (01, 02, ...)
        if (
          hundreds > 0 ||
          (!isHighestGroup && result.includes("không trăm"))
        ) {
          // Có hàng trăm HOẶC là nhóm giữa có "không trăm" → dùng "linh"
          result += "linh " + ones[onesDigit];
        } else {
          // Số đơn lẻ hoặc nhóm đầu không có hàng trăm → không dùng "linh"
          result += ones[onesDigit];
        }
      } else if (tensDigit === 1) {
        // Trường hợp 1X (10-19)
        if (onesDigit === 0) {
          result += "mười";
        } else if (onesDigit === 5) {
          result += "mười lăm";
        } else {
          result += "mười " + ones[onesDigit];
        }
      } else if (tensDigit > 1) {
        // Trường hợp 2X, 3X, ..., 9X
        result += tens[tensDigit];
        if (onesDigit > 0) {
          if (onesDigit === 1 && tensDigit > 1) {
            result += " mốt"; // 21, 31, 41, ...
          } else if (onesDigit === 5 && tensDigit > 1) {
            result += " lăm"; // 25, 35, 45, ...
          } else {
            result += " " + ones[onesDigit];
          }
        }
      }
    }

    return result;
  };

  // Tách số thành các nhóm 3 chữ số
  const groups: number[] = [];
  let tempNum = num;
  while (tempNum > 0) {
    groups.push(tempNum % 1000);
    tempNum = Math.floor(tempNum / 1000);
  }

  let result = "";
  for (let i = groups.length - 1; i >= 0; i--) {
    const currentGroup = groups[i];
    const isHighestGroup = i === groups.length - 1;

    if (currentGroup > 0) {
      if (result !== "") result += " ";
      result += readHundreds(currentGroup, isHighestGroup);
      if (i > 0) {
        result += " " + scales[i];
      }
    }
  }

  // Viết hoa chữ cái đầu và thêm "đồng"
  result = result.charAt(0)?.toUpperCase() + result.slice(1) + " đồng";

  return result;
};
