import { Dimensions } from "react-native";

import gs, { colors } from "gstyles";
export const { width, height } = Dimensions.get("window");
// Export tab navigation utilities
export const TabScreens = {
  SO_CAN: "/(tabs)/so-can",
  KHACH_HANG: "/(tabs)/khach-hang",
  BAO_CAO: "/(tabs)/bao-cao",
  PROFILE: "/(tabs)/tai-khoan",
  // NOTIFICATION: "/(tabs)/notification",
} as const;

export const CONTACT_PHONE = "0971197218";

export const MEMBERSHIP_PLAN_COLORS = {
  FREE: "#D3D3D3",
  PROFESSIONAL: "#F9E37C",
  ENTERPRISE: "#A8E6CF",
  FREE_TEXT: "#666666",
  PROFESSIONAL_TEXT: "#5A4300",
  ENTERPRISE_TEXT: "#1B4332",
} as const;

export const ORDER_COLORS = {
  // Bổ sung cho hệ thống hạt điều
  NEW: "#91C8F6", // Mới tạo
  WEIGHING: "#F6C391", // Đang cân
  PENDING_TARE_UPDATE: "#F9E37C", // Chờ cập nhật bì
  COMPLETED: "#A8E6CF", // Hoàn thành
  CANCELLED: "#FFB3B3", // Đã hủy
  NEW_TEXT: "#0C2D57",
  WEIGHING_TEXT: "#7C3A00",
  PENDING_TARE_UPDATE_TEXT: "#5A4300",
  COMPLETED_TEXT: "#1B4332",
  CANCELLED_TEXT: "#781B1B",
} as const;

export const ORDER_STATUS = {
  NEW: "NEW",
  WEIGHING: "WEIGHING",
  PENDING_TARE_UPDATE: "PENDING_TARE_UPDATE",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
} as const;
export const ORDER_STATUS_TEXT = {
  NEW: "Mới tạo",
  WEIGHING: "Đang cân",
  PENDING_TARE_UPDATE: "Chờ cập nhật bì",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã hủy",
} as const;
export const ORDER_BUTTON_TEXT = {
  NEW: "Bắt đầu cân",
  WEIGHING: "Tiếp tục cân",
  PENDING_TARE_UPDATE: "Cập nhật bì",
  COMPLETED: "Đăng tin",
} as const;

export const ORDERS_MOCK = [
  {
    id: 1,
    customerName: "Nguyễn Văn A",
    productType: "W320",
    weight: 3200,
    weightAfterTare: 3000,
    pricePerKg: 50000,
    totalAmount: 150000000,
    weighingCount: 12,
    status: "NEW",
    weighingData: [
      { c1: 300, c2: 300, c3: 100, c4: 200, c5: 400 },
      { c1: 300, c2: 300, c3: 100, c4: 200, c5: 400 },
      { c1: 300, c2: 300, c3: 100, c4: 200, c5: 400 },
      { c1: 300, c2: 300, c3: 100, c4: 200, c5: 400 },
      { c1: 300, c2: 300, c3: 100, c4: 200, c5: 400 },
    ],
    total: { c1: 1500, c2: 1500, c3: 500, c4: 1000, c5: 2000 },
  },
  {
    id: 2,
    customerName: "Trần Thị B",
    productType: "W240",
    weight: 2500,
    weightAfterTare: 2300,
    pricePerKg: 80000,
    totalAmount: 184000000,
    weighingCount: 8,
    status: "WEIGHING",
    weighingData: [
      { c1: 250, c2: 250, c3: 150, c4: 150, c5: 300 },
      { c1: 250, c2: 250, c3: 150, c4: 150, c5: 300 },
      { c1: 250, c2: 250, c3: 150, c4: 150, c5: 300 },
      { c1: 250, c2: 250, c3: 150, c4: 150, c5: 300 },
    ],
    total: { c1: 1000, c2: 1000, c3: 600, c4: 600, c5: 1200 },
  },
  {
    id: 3,
    customerName: "Lê Văn C",
    productType: "W180",
    weight: 4000,
    weightAfterTare: 3800,
    pricePerKg: 100000,
    totalAmount: 380000000,
    weighingCount: 15,
    status: "COMPLETED",
    weighingData: [
      { c1: 400, c2: 400, c3: 200, c4: 300, c5: 500 },
      { c1: 400, c2: 400, c3: 200, c4: 300, c5: 500 },
      { c1: 400, c2: 400, c3: 200, c4: 300, c5: 500 },
      { c1: 400, c2: 400, c3: 200, c4: 300, c5: 500 },
      { c1: 400, c2: 400, c3: 200, c4: 300, c5: 500 },
    ],
    total: { c1: 2000, c2: 2000, c3: 1000, c4: 1500, c5: 2500 },
  },
  {
    id: 4,
    customerName: "Phạm Thị D",
    productType: "W450",
    weight: 1800,
    weightAfterTare: 1600,
    pricePerKg: 45000,
    totalAmount: 72000000,
    weighingCount: 6,
    status: "CANCELLED",
    weighingData: [
      { c1: 200, c2: 200, c3: 100, c4: 150, c5: 250 },
      { c1: 200, c2: 200, c3: 100, c4: 150, c5: 250 },
      { c1: 200, c2: 200, c3: 100, c4: 150, c5: 250 },
    ],
    total: { c1: 600, c2: 600, c3: 300, c4: 450, c5: 750 },
  },
  {
    id: 5,
    customerName: "Hoàng Văn E",
    productType: "W210",
    weight: 3500,
    weightAfterTare: 3300,
    pricePerKg: 75000,
    totalAmount: 247500000,
    weighingCount: 10,
    status: "PENDING_TARE_UPDATE",
    weighingData: [
      { c1: 350, c2: 350, c3: 150, c4: 250, c5: 450 },
      { c1: 350, c2: 350, c3: 150, c4: 250, c5: 450 },
      { c1: 350, c2: 350, c3: 150, c4: 250, c5: 450 },
      { c1: 350, c2: 350, c3: 150, c4: 250, c5: 450 },
      { c1: 350, c2: 350, c3: 150, c4: 250, c5: 450 },
    ],
    total: { c1: 1750, c2: 1750, c3: 750, c4: 1250, c5: 2250 },
  },
];

export const LEDGER_TYPES = [
  // Theo thời gian
  {
    label: "Sổ cân hàng ngày",
    value: "daily",
    description: "Sổ cân theo ngày",
  },
  {
    label: "Sổ cân theo tuần",
    value: "weekly",
    description: "Sổ cân theo tuần",
  },
  {
    label: "Sổ cân theo tháng",
    value: "monthly",
    description: "Sổ cân theo tháng",
  },

  // Theo khách hàng
  {
    label: "Sổ cân cho từng khách hàng",
    value: "customer",
    description: "Sổ cân theo khách hàng",
  },
  {
    label: "Sổ cân bán lẻ",
    value: "retail",
    description: "Sổ cân bán lẻ (không tên)",
  },
  {
    label: "Sổ cân bán sỉ",
    value: "wholesale",
    description: "Sổ cân bán sỉ",
  },

  // Theo mục đích
  {
    label: "Sổ cân tổng hợp",
    value: "general",
    description: "Sổ cân tổng hợp",
  },
  {
    label: "Sổ cân đặc biệt",
    value: "special",
    description: "Sổ cân đặc biệt (event, khuyến mãi)",
  },
  {
    label: "Sổ cân mẫu",
    value: "sample",
    description: "Sổ cân mẫu/thử nghiệm",
  },
];

export const ERROR_MESSAGE = {};
