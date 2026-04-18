export type Product = {
  id: string;
  brand: string;
  name: string;
  price: number;
  was: number;
  discount: number;
  rating: number;
  reviews: number;
  dawn: boolean;
  tag?: "BEST" | "NEW" | "HOT";
  img: string;
};

export type CartItem = Product & { qty: number };

export const PRODUCTS: Product[] = [
  { id: "p1", brand: "LUMENX", name: "Pro Wireless Earbuds G3 — Active Noise Cancellation, 36h battery", price: 189000, was: 249000, discount: 24, rating: 4.8, reviews: 12483, dawn: true, tag: "BEST", img: "earbuds · product shot" },
  { id: "p2", brand: "NORA", name: '27" 4K OLED Monitor with 240Hz refresh', price: 748000, was: 899000, discount: 17, rating: 4.7, reviews: 2034, dawn: false, tag: "NEW", img: 'monitor · 27" OLED' },
  { id: "p3", brand: "KIBI", name: 'Ultralight Laptop 14" — M-series, 16GB/512GB, Graphite', price: 1699000, was: 1899000, discount: 11, rating: 4.9, reviews: 8921, dawn: true, tag: "HOT", img: 'laptop · 14" graphite' },
  { id: "p4", brand: "PULSE", name: "Mechanical Keyboard K75 — low-profile, hot-swap, ISO layout", price: 129000, was: 169000, discount: 24, rating: 4.6, reviews: 4521, dawn: true, img: "keyboard · K75" },
  { id: "p5", brand: "AVIAN", name: "Smart Watch S9 — LTE, titanium case 45mm", price: 529000, was: 649000, discount: 18, rating: 4.7, reviews: 6712, dawn: false, img: "watch · titanium 45mm" },
  { id: "p6", brand: "HALO", name: "Over-ear Headphones H7 — studio-grade", price: 349000, was: 429000, discount: 19, rating: 4.8, reviews: 3387, dawn: true, img: "headphones · H7" },
  { id: "p7", brand: "OKTA", name: "Portable SSD 2TB — USB-C, read 2000MB/s", price: 149000, was: 189000, discount: 21, rating: 4.9, reviews: 9104, dawn: true, img: "SSD · 2TB" },
  { id: "p8", brand: "ZENO", name: "Gaming Mouse Z6 Pro — 8K polling, 58g", price: 119000, was: 149000, discount: 20, rating: 4.7, reviews: 2776, dawn: true, img: "mouse · Z6 Pro" },
];

export const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "audio", label: "Audio" },
  { key: "pc", label: "Computers" },
  { key: "mobile", label: "Mobile" },
  { key: "display", label: "Displays" },
  { key: "wearable", label: "Wearables" },
  { key: "gaming", label: "Gaming" },
  { key: "storage", label: "Storage" },
  { key: "camera", label: "Cameras" },
  { key: "smart", label: "Smart Home" },
] as const;

export const formatKRW = (n: number) => "₩" + n.toLocaleString("en-US");

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
