// ============================================================
// Shared data layer – products & PC builder components
// ============================================================

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number; // VND
  image: string;
  glow: string;
  specs: string[];
  description: string;
  badge?: string;
};

export type ComponentCategory =
  | "CPU" | "GPU" | "RAM" | "Mainboard" | "Storage" | "PSU" | "Case" | "Cooling";

export type PCComponent = {
  id: string;
  category: ComponentCategory;
  name: string;
  price: number;
  socket?: string;
  tdp?: number;
  ramType?: string;
  formFactor?: string;
};

// ─── Products ────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "TIG-Xtreme RTX 4090",
    category: "Custom PC",
    price: 125_000_000,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-blue)",
    badge: "BEST SELLER",
    description: "Cỗ máy chiến đấu đỉnh cao với RTX 4090 và i9-14900K. Được lắp ráp thủ công, đi dây giấu kín, test nhiệt 24h trước khi giao.",
    specs: ["Intel Core i9-14900K", "NVIDIA RTX 4090 24GB", "64GB DDR5 6000MHz", "2TB NVMe PCIe 5.0", "850W Gold PSU", "Full-Tower ARGB Case"],
  },
  {
    id: 2,
    name: "Asus ROG Strix G16",
    category: "Gaming Laptop",
    price: 45_990_000,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-purple)",
    badge: "HOT",
    description: "Laptop gaming mỏng nhẹ với hiệu năng không giới hạn. Màn hình 240Hz QHD, tản nhiệt Tri-Fan Technology.",
    specs: ["Intel Core i9-13980HX", "NVIDIA RTX 4080 Laptop", "32GB DDR5", "1TB NVMe SSD", "16\" QHD 240Hz", "90Wh Battery"],
  },
  {
    id: 3,
    name: "TIG Titan Keyboard Pro",
    category: "Accessories",
    price: 3_490_000,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-red)",
    description: "Bàn phím cơ 75% với switch Gateron G Pro Yellow, RGB per-key, gasket mount cho cảm giác gõ êm ái.",
    specs: ["Layout 75% Compact", "Gateron G Pro Yellow Switch", "Per-key RGB Backlight", "Gasket Mount", "PBT Double-shot Keycaps", "USB-C Detachable Cable"],
  },
  {
    id: 4,
    name: "TIG-Pro RTX 4070 Ti",
    category: "Custom PC",
    price: 68_000_000,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-purple)",
    badge: "NEW",
    description: "Hiệu năng 1440p tuyệt đỉnh với RTX 4070 Ti Super và Ryzen 7 7800X3D. Lựa chọn tối ưu cho game thủ nghiêm túc.",
    specs: ["AMD Ryzen 7 7800X3D", "NVIDIA RTX 4070 Ti Super", "32GB DDR5 5600MHz", "1TB NVMe PCIe 4.0", "750W Gold PSU", "Mid-Tower ARGB Case"],
  },
  {
    id: 5,
    name: "Logitech G Pro X Superlight 2",
    category: "Accessories",
    price: 2_890_000,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-blue)",
    description: "Chuột gaming không dây nhẹ nhất thế giới. Sensor HERO 2 25K DPI, pin 95 giờ, kết nối LIGHTSPEED.",
    specs: ["HERO 2 Sensor 25,600 DPI", "LIGHTSPEED Wireless", "60g Ultra-light", "95-hour Battery", "PTFE Feet", "USB-C Charging"],
  },
  {
    id: 6,
    name: "Samsung Odyssey G7 32\"",
    category: "Monitor",
    price: 18_500_000,
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800",
    glow: "var(--color-neon-red)",
    badge: "SALE",
    description: "Màn hình gaming cong 1000R 32\" WQHD 240Hz. G-Sync Compatible, HDR600, độ trễ 1ms.",
    specs: ["32\" WQHD 2560×1440", "240Hz Refresh Rate", "1ms Response Time", "1000R Curved VA", "HDR600", "G-Sync Compatible"],
  },
];

export const CATEGORIES = ["Tất Cả", "Custom PC", "Gaming Laptop", "Accessories", "Monitor"] as const;

export function formatPrice(price: number): string {
  return price.toLocaleString("vi-VN") + "đ";
}

// ─── PC Builder Components ───────────────────────────────────

export const PC_COMPONENTS: PCComponent[] = [
  // CPUs
  { id: "cpu-1", category: "CPU", name: "Intel Core i9-14900K", price: 15_500_000, socket: "LGA1700", tdp: 125, ramType: "DDR5" },
  { id: "cpu-2", category: "CPU", name: "Intel Core i7-14700K", price: 10_200_000, socket: "LGA1700", tdp: 125, ramType: "DDR5" },
  { id: "cpu-3", category: "CPU", name: "Intel Core i5-14600K", price: 7_500_000, socket: "LGA1700", tdp: 125, ramType: "DDR5" },
  { id: "cpu-4", category: "CPU", name: "AMD Ryzen 9 7950X", price: 18_000_000, socket: "AM5", tdp: 170, ramType: "DDR5" },
  { id: "cpu-5", category: "CPU", name: "AMD Ryzen 7 7800X3D", price: 11_500_000, socket: "AM5", tdp: 120, ramType: "DDR5" },
  { id: "cpu-6", category: "CPU", name: "AMD Ryzen 5 7600X", price: 6_200_000, socket: "AM5", tdp: 105, ramType: "DDR5" },
  // Mainboards
  { id: "mb-1", category: "Mainboard", name: "ASUS ROG Maximus Z790 Hero", price: 18_500_000, socket: "LGA1700", ramType: "DDR5", formFactor: "ATX" },
  { id: "mb-2", category: "Mainboard", name: "MSI MAG Z790 Tomahawk WiFi", price: 8_200_000, socket: "LGA1700", ramType: "DDR5", formFactor: "ATX" },
  { id: "mb-3", category: "Mainboard", name: "Gigabyte B760M DS3H", price: 3_500_000, socket: "LGA1700", ramType: "DDR5", formFactor: "mATX" },
  { id: "mb-4", category: "Mainboard", name: "ASUS ROG Crosshair X670E", price: 16_000_000, socket: "AM5", ramType: "DDR5", formFactor: "ATX" },
  { id: "mb-5", category: "Mainboard", name: "MSI MAG X670E Tomahawk WiFi", price: 9_500_000, socket: "AM5", ramType: "DDR5", formFactor: "ATX" },
  { id: "mb-6", category: "Mainboard", name: "Gigabyte B650M DS3H", price: 4_200_000, socket: "AM5", ramType: "DDR5", formFactor: "mATX" },
  // GPUs
  { id: "gpu-1", category: "GPU", name: "NVIDIA RTX 4090 24GB", price: 55_000_000, tdp: 450 },
  { id: "gpu-2", category: "GPU", name: "NVIDIA RTX 4080 Super 16GB", price: 32_000_000, tdp: 320 },
  { id: "gpu-3", category: "GPU", name: "NVIDIA RTX 4070 Ti Super 16GB", price: 22_000_000, tdp: 285 },
  { id: "gpu-4", category: "GPU", name: "NVIDIA RTX 4070 Super 12GB", price: 16_500_000, tdp: 220 },
  { id: "gpu-5", category: "GPU", name: "AMD RX 7900 XTX 24GB", price: 28_000_000, tdp: 355 },
  { id: "gpu-6", category: "GPU", name: "AMD RX 7800 XT 16GB", price: 12_000_000, tdp: 263 },
  // RAM
  { id: "ram-1", category: "RAM", name: "G.Skill Trident Z5 64GB DDR5-6000", price: 8_200_000, ramType: "DDR5" },
  { id: "ram-2", category: "RAM", name: "Corsair Dominator 32GB DDR5-5600", price: 4_500_000, ramType: "DDR5" },
  { id: "ram-3", category: "RAM", name: "Kingston Fury Beast 16GB DDR5-5200", price: 2_200_000, ramType: "DDR5" },
  // Storage
  { id: "ssd-1", category: "Storage", name: "Samsung 990 Pro 2TB NVMe PCIe 5.0", price: 5_500_000 },
  { id: "ssd-2", category: "Storage", name: "WD Black SN850X 1TB NVMe PCIe 4.0", price: 3_200_000 },
  { id: "ssd-3", category: "Storage", name: "Seagate Barracuda 4TB HDD", price: 2_800_000 },
  // PSU
  { id: "psu-1", category: "PSU", name: "Corsair HX1200 1200W Platinum", price: 6_500_000, tdp: 1200 },
  { id: "psu-2", category: "PSU", name: "Seasonic Focus GX-850 850W Gold", price: 3_800_000, tdp: 850 },
  { id: "psu-3", category: "PSU", name: "EVGA SuperNOVA 750W Gold", price: 2_900_000, tdp: 750 },
  // Cases
  { id: "case-1", category: "Case", name: "Lian Li O11 Dynamic EVO XL", price: 5_200_000, formFactor: "ATX" },
  { id: "case-2", category: "Case", name: "NZXT H9 Flow", price: 4_500_000, formFactor: "ATX" },
  { id: "case-3", category: "Case", name: "Fractal Design Pop Air", price: 2_800_000, formFactor: "mATX" },
  // Cooling
  { id: "cool-1", category: "Cooling", name: "NZXT Kraken 360 AIO", price: 4_200_000 },
  { id: "cool-2", category: "Cooling", name: "Corsair iCUE H150i Elite 360mm", price: 5_500_000 },
  { id: "cool-3", category: "Cooling", name: "Noctua NH-D15 Air Cooler", price: 2_500_000 },
];

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  "CPU", "Mainboard", "GPU", "RAM", "Storage", "PSU", "Case", "Cooling",
];

// ─── Compatibility checker ────────────────────────────────────

export type CompatibilityIssue = {
  severity: "error" | "warning";
  message: string;
};

export function checkCompatibility(
  selected: Partial<Record<ComponentCategory, PCComponent>>
): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];
  const cpu = selected["CPU"];
  const mb = selected["Mainboard"];
  const ram = selected["RAM"];
  const gpu = selected["GPU"];
  const psu = selected["PSU"];

  if (cpu && mb && cpu.socket !== mb.socket) {
    issues.push({ severity: "error", message: `CPU socket ${cpu.socket} không tương thích với Mainboard socket ${mb.socket}.` });
  }
  if (cpu && ram && cpu.ramType && ram.ramType && cpu.ramType !== ram.ramType) {
    issues.push({ severity: "error", message: `CPU hỗ trợ ${cpu.ramType} nhưng RAM là ${ram.ramType}.` });
  }
  if (mb && ram && mb.ramType && ram.ramType && mb.ramType !== ram.ramType) {
    issues.push({ severity: "error", message: `Mainboard hỗ trợ ${mb.ramType} nhưng RAM là ${ram.ramType}.` });
  }
  if (psu && (cpu || gpu)) {
    const cpuTdp = cpu?.tdp ?? 0;
    const gpuTdp = gpu?.tdp ?? 0;
    const totalTdp = cpuTdp + gpuTdp + 100;
    if (psu.tdp && psu.tdp < totalTdp) {
      issues.push({ severity: "error", message: `PSU ${psu.tdp}W không đủ cho hệ thống ước tính ${totalTdp}W.` });
    } else if (psu.tdp && psu.tdp < totalTdp * 1.2) {
      issues.push({ severity: "warning", message: `PSU ${psu.tdp}W gần đạt giới hạn. Khuyến nghị dư ít nhất 20%.` });
    }
  }
  return issues;
}
