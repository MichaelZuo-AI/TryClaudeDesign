// ── Reusable UI atoms ──

const Placeholder = ({ label, ratio = '1 / 1', stripe = 135, radius = 12, style = {} }) => (
  <div className="prod-img" style={{
    aspectRatio: ratio, borderRadius: radius,
    backgroundImage: `repeating-linear-gradient(${stripe}deg, #EEF1F6 0 10px, #E5E9F0 10px 20px)`,
    ...style,
  }}>
    {label && <div className="placeholder-label">{label}</div>}
  </div>
);

const Badge = ({ kind, children }) => {
  const map = {
    dawn: 'badge-dawn', sale: 'badge-sale', new: 'badge-new', member: 'badge-member'
  };
  return <span className={`badge ${map[kind] || ''}`}>{children}</span>;
};

const Stepper = ({ value, onChange, min = 1, max = 99 }) => (
  <div className="stepper">
    <button disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
      <Icon name="minus" size={14} stroke={2.2} />
    </button>
    <div className="qty">{value}</div>
    <button disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
      <Icon name="plus" size={14} stroke={2.2} />
    </button>
  </div>
);

const Checkbox = ({ checked, onChange, square = false }) => (
  <div
    className={`checkbox ${checked ? 'checked' : ''} ${square ? 'square' : ''}`}
    onClick={(e) => { e.stopPropagation(); onChange(!checked); }}
  >
    {checked && <Icon name="check" size={12} stroke={3} />}
  </div>
);

// Product card
const ProductCard = ({ p, onTap, onAddCart, size = 'md' }) => {
  const [fav, setFav] = React.useState(false);
  return (
    <div className="prod-card" onClick={() => onTap?.(p)}>
      <Placeholder label={p.img}>
        <div className="prod-badge-row">
          {p.tag === 'BEST' && <Badge kind="new">Best</Badge>}
          {p.tag === 'HOT' && <Badge kind="sale">Hot</Badge>}
          {p.tag === 'NEW' && <Badge kind="member">New</Badge>}
        </div>
        <div className="heart" onClick={(e) => { e.stopPropagation(); setFav(!fav); }}>
          <Icon name={fav ? 'heartFill' : 'heart'} size={14} stroke={2} color={fav ? '#F23648' : '#5A6170'} />
        </div>
      </Placeholder>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div className="prod-brand">{p.brand}</div>
        <div className="prod-title">{p.name}</div>
        <div className="prod-price-row">
          <span className="prod-discount">{p.discount}%</span>
          <span className="prod-price num">{formatKRW(p.price)}</span>
        </div>
        <div className="prod-meta">
          {p.dawn && <Badge kind="dawn">Dawn</Badge>}
          <span className="prod-star">★ {p.rating}</span>
          <span>({p.reviews.toLocaleString()})</span>
        </div>
      </div>
    </div>
  );
};

// Toast provider
const ToastContext = React.createContext({ push: () => {} });

function ToastHost({ children }) {
  const [toasts, setToasts] = React.useState([]);
  const push = React.useCallback((msg, opts = {}) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(t => [...t, { id, msg, icon: opts.icon }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), opts.duration || 2200);
  }, []);
  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="toast-wrap">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            {t.icon && <span>{t.icon}</span>}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
const useToast = () => React.useContext(ToastContext);

// Tab bar (with active route)
const TabBar = ({ route, onNav }) => {
  const items = [
    { key: 'home', icon: 'home', label: 'Home' },
    { key: 'category', icon: 'category', label: 'Category' },
    { key: 'live', icon: 'live', label: 'Live' },
    { key: 'cart', icon: 'cart', label: 'Cart' },
    { key: 'my', icon: 'user', label: 'My' },
  ];
  const [cartBounce, setCartBounce] = React.useState(false);
  React.useEffect(() => {
    const handler = () => { setCartBounce(true); setTimeout(() => setCartBounce(false), 500); };
    window.addEventListener('cart-ping', handler);
    return () => window.removeEventListener('cart-ping', handler);
  }, []);
  return (
    <div className="tabbar">
      {items.map(it => (
        <div
          key={it.key}
          className={`tab ${route === it.key ? 'active' : ''}`}
          onClick={() => onNav(it.key)}
        >
          <span className={it.key === 'cart' && cartBounce ? 'cart-bounce' : ''} style={{ display: 'inline-flex' }}>
            <Icon name={it.icon} size={22} stroke={route === it.key ? 2.2 : 1.8} />
          </span>
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
};

// Pull-to-refresh hook
function usePullToRefresh(scrollRef, onRefresh) {
  const [pulling, setPulling] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let startY = 0, active = false;
    const touchStart = (e) => {
      if (el.scrollTop <= 0) { startY = e.touches[0].clientY; active = true; }
    };
    const touchMove = (e) => {
      if (!active) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 70 && !pulling) setPulling(true);
    };
    const touchEnd = () => {
      if (pulling && !refreshing) {
        setRefreshing(true);
        onRefresh?.();
        setTimeout(() => { setPulling(false); setRefreshing(false); }, 1100);
      } else {
        setPulling(false);
      }
      active = false;
    };
    el.addEventListener('touchstart', touchStart, { passive: true });
    el.addEventListener('touchmove', touchMove, { passive: true });
    el.addEventListener('touchend', touchEnd);
    // mouse fallback for desktop demo
    let mDown = false, mStartY = 0;
    const mouseDown = (e) => { if (el.scrollTop <= 0) { mDown = true; mStartY = e.clientY; } };
    const mouseMove = (e) => { if (mDown && e.clientY - mStartY > 70) setPulling(true); };
    const mouseUp = () => {
      if (pulling && !refreshing) {
        setRefreshing(true); onRefresh?.();
        setTimeout(() => { setPulling(false); setRefreshing(false); }, 1100);
      } else { setPulling(false); }
      mDown = false;
    };
    el.addEventListener('mousedown', mouseDown);
    window.addEventListener('mousemove', mouseMove);
    window.addEventListener('mouseup', mouseUp);
    return () => {
      el.removeEventListener('touchstart', touchStart);
      el.removeEventListener('touchmove', touchMove);
      el.removeEventListener('touchend', touchEnd);
      el.removeEventListener('mousedown', mouseDown);
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mouseup', mouseUp);
    };
  }, [scrollRef, pulling, refreshing, onRefresh]);
  return { pulling, refreshing };
}

Object.assign(window, { Placeholder, Badge, Stepper, Checkbox, ProductCard, ToastHost, useToast, TabBar, usePullToRefresh });
