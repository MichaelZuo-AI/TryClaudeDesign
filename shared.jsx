// ── Shared icons (stroke-based, consistent 22px default) ──
const Icon = ({ name, size = 22, stroke = 1.8, color = 'currentColor' }) => {
  const paths = {
    home:      <><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2z"/></>,
    category:  <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    live:      <><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M17 10l4-2v8l-4-2"/></>,
    cart:      <><path d="M4 5h2l2 11a2 2 0 002 2h8a2 2 0 002-2l2-7H6"/><circle cx="10" cy="21" r="1"/><circle cx="17" cy="21" r="1"/></>,
    user:      <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></>,
    search:    <><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></>,
    back:      <><path d="M15 18l-6-6 6-6"/></>,
    close:     <><path d="M6 6l12 12M18 6L6 18"/></>,
    heart:     <><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/></>,
    heartFill: <><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" fill="currentColor"/></>,
    share:     <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></>,
    filter:    <><path d="M3 6h18M6 12h12M10 18h4"/></>,
    sort:      <><path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/></>,
    chevR:     <><path d="M9 6l6 6-6 6"/></>,
    chevD:     <><path d="M6 9l6 6 6-6"/></>,
    chevU:     <><path d="M6 15l6-6 6 6"/></>,
    plus:      <><path d="M12 5v14M5 12h14"/></>,
    minus:     <><path d="M5 12h14"/></>,
    check:     <><path d="M5 13l4 4L19 7"/></>,
    star:      <><path d="M12 3l2.6 6 6.4.5-4.9 4.3 1.5 6.2L12 17l-5.6 3 1.5-6.2L3 9.5 9.4 9z" fill="currentColor" stroke="none"/></>,
    starO:     <><path d="M12 3l2.6 6 6.4.5-4.9 4.3 1.5 6.2L12 17l-5.6 3 1.5-6.2L3 9.5 9.4 9z"/></>,
    bell:      <><path d="M6 8a6 6 0 0112 0v5l2 3H4l2-3z"/><path d="M10 19a2 2 0 004 0"/></>,
    menu:      <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    bag:       <><path d="M6 7h12l-1 13H7zM9 7V5a3 3 0 016 0v2"/></>,
    truck:     <><rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>,
    dawn:      <><path d="M4 18a8 8 0 0116 0"/><path d="M2 18h20M12 4v2M5 7l1.4 1.4M19 7l-1.4 1.4"/></>,
    play:      <><path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/></>,
    eye:       <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
    mic:       <><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></>,
    camera:    <><path d="M3 7h4l2-2h6l2 2h4v12H3z"/><circle cx="12" cy="13" r="4"/></>,
    qr:        <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M20 14v3M14 20h7"/></>,
    ticket:    <><path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4z"/><path d="M12 6v12" strokeDasharray="2 2"/></>,
    gift:      <><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c0-2 2-4 4-4s2 2 0 4h-4zM12 8c0-2-2-4-4-4s-2 2 0 4h4z"/></>,
    map:       <><path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2z"/><path d="M9 3v16M15 5v16"/></>,
    mail:      <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
    lock:      <><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></>,
    phone:     <><path d="M5 3h5l2 5-3 2a11 11 0 005 5l2-3 5 2v5a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></>,
    coupon:    <><path d="M4 7a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3a2 2 0 000-4z"/><path d="M9 9v6"/></>,
    point:     <><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h4a2 2 0 010 4H9"/></>,
    fire:      <><path d="M12 3s3 4 3 7a3 3 0 01-6 0c0-1 1-2 1-3s-3 3-3 7a5 5 0 0010 0c0-5-5-11-5-11z" fill="currentColor" stroke="none"/></>,
    new:       <><circle cx="12" cy="12" r="9"/><path d="M9 8v8l6-8v8"/></>,
    edit:      <><path d="M4 20h4l10-10-4-4L4 16zM14 6l4 4"/></>,
    trash:     <><path d="M4 7h16M6 7v13a1 1 0 001 1h10a1 1 0 001-1V7M9 7V4h6v3M10 11v6M14 11v6"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

// ── Mock product data ──
const PRODUCTS = [
  { id: 'p1', brand: 'LUMENX', name: 'Pro Wireless Earbuds G3 — Active Noise Cancellation, 36h battery', price: 189000, was: 249000, discount: 24, rating: 4.8, reviews: 12483, dawn: true, tag: 'BEST', img: 'earbuds · product shot' },
  { id: 'p2', brand: 'NORA', name: '27" 4K OLED Monitor with 240Hz refresh', price: 748000, was: 899000, discount: 17, rating: 4.7, reviews: 2034, dawn: false, tag: 'NEW', img: 'monitor · 27" OLED' },
  { id: 'p3', brand: 'KIBI', name: 'Ultralight Laptop 14" — M-series, 16GB/512GB, Graphite', price: 1699000, was: 1899000, discount: 11, rating: 4.9, reviews: 8921, dawn: true, tag: 'HOT', img: 'laptop · 14" graphite' },
  { id: 'p4', brand: 'PULSE', name: 'Mechanical Keyboard K75 — low-profile, hot-swap, ISO layout', price: 129000, was: 169000, discount: 24, rating: 4.6, reviews: 4521, dawn: true, img: 'keyboard · K75' },
  { id: 'p5', brand: 'AVIAN', name: 'Smart Watch S9 — LTE, titanium case 45mm', price: 529000, was: 649000, discount: 18, rating: 4.7, reviews: 6712, dawn: false, img: 'watch · titanium 45mm' },
  { id: 'p6', brand: 'HALO', name: 'Over-ear Headphones H7 — studio-grade', price: 349000, was: 429000, discount: 19, rating: 4.8, reviews: 3387, dawn: true, img: 'headphones · H7' },
  { id: 'p7', brand: 'OKTA', name: 'Portable SSD 2TB — USB-C, read 2000MB/s', price: 149000, was: 189000, discount: 21, rating: 4.9, reviews: 9104, dawn: true, img: 'SSD · 2TB' },
  { id: 'p8', brand: 'ZENO', name: 'Gaming Mouse Z6 Pro — 8K polling, 58g', price: 119000, was: 149000, discount: 20, rating: 4.7, reviews: 2776, dawn: true, img: 'mouse · Z6 Pro' },
];

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'audio', label: 'Audio' },
  { key: 'pc', label: 'Computers' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'display', label: 'Displays' },
  { key: 'wearable', label: 'Wearables' },
  { key: 'gaming', label: 'Gaming' },
  { key: 'storage', label: 'Storage' },
  { key: 'camera', label: 'Cameras' },
  { key: 'smart', label: 'Smart Home' },
];

const formatKRW = (n) => '₩' + n.toLocaleString('en-US');

Object.assign(window, { Icon, PRODUCTS, CATEGORIES, formatKRW });
