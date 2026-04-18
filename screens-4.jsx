// ── Cart ──
const Cart = ({ items, setItems, onProduct, onNav, onCheckout }) => {
  const [selected, setSelected] = React.useState(() => new Set(items.map(i => i.id)));
  React.useEffect(() => {
    setSelected(prev => {
      const next = new Set(prev);
      items.forEach(i => next.add(i.id));
      return next;
    });
  }, [items.length]);

  const toggle = (id) => setSelected(s => {
    const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n;
  });
  const allOn = selected.size === items.length && items.length > 0;
  const toggleAll = () => setSelected(allOn ? new Set() : new Set(items.map(i => i.id)));

  const updateQty = (id, q) =>
    setItems(items.map(i => i.id === id ? { ...i, qty: q } : i));
  const removeItem = (id) => setItems(items.filter(i => i.id !== id));

  const selectedItems = items.filter(i => selected.has(i.id));
  const subtotal = selectedItems.reduce((s, i) => s + i.price * i.qty, 0);
  const wasTotal = selectedItems.reduce((s, i) => s + i.was * i.qty, 0);
  const discount = wasTotal - subtotal;
  const shipping = subtotal > 50000 ? 0 : 3000;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <>
        <div className="top-bar"><div className="top-bar-title">Cart</div></div>
        <div className="screen-scroll" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 32 }}>
          <div style={{ width: 80, height: 80, borderRadius: 999, background: 'var(--bg-2)', display: 'grid', placeItems: 'center' }}>
            <Icon name="cart" size={32} color="#8E96A4" />
          </div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Your cart is empty</div>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', textAlign: 'center' }}>
            Browse products and add your favorites.<br/>Order by midnight for dawn delivery.
          </div>
          <button className="btn btn-primary" onClick={() => onNav('home')} style={{ marginTop: 8, width: 200 }}>
            Start shopping
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-title" style={{ textAlign: 'left' }}>Cart <span className="num" style={{ color: 'var(--ink-3)', fontWeight: 600 }}>{items.length}</span></div>
        <button style={{ fontSize: 13, color: 'var(--ink-3)', padding: '0 8px' }}>Edit</button>
      </div>
      <div className="screen-scroll">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--line-2)' }}>
          <Checkbox checked={allOn} onChange={toggleAll} square />
          <span style={{ fontSize: 13, fontWeight: 600 }}>
            Select all <span className="num" style={{ color: 'var(--ink-3)', fontWeight: 500 }}>({selected.size}/{items.length})</span>
          </span>
          <div style={{ flex: 1 }} />
          <button style={{ fontSize: 12, color: 'var(--ink-3)' }}>Remove selected</button>
        </div>

        {/* dawn cutoff banner */}
        <div style={{
          margin: '12px 16px',
          padding: '10px 12px', background: '#E9F7F5', borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 10,
          border: '1px solid rgba(11,165,106,0.15)'
        }}>
          <Icon name="dawn" size={18} color="var(--dawn)" />
          <div style={{ fontSize: 12, flex: 1 }}>
            <span style={{ fontWeight: 700, color: 'var(--dawn)' }}>Dawn delivery</span>
            <span style={{ color: 'var(--ink-2)' }}> — order in </span>
            <span style={{ fontWeight: 700, color: 'var(--ink-1)' }} className="num">5h 23m</span>
            <span style={{ color: 'var(--ink-2)' }}> for Sat 7 AM arrival</span>
          </div>
        </div>

        <div>
          {items.map(it => (
            <div key={it.id} style={{ padding: '16px', borderBottom: '1px solid var(--line-2)', display: 'flex', gap: 12 }}>
              <Checkbox checked={selected.has(it.id)} onChange={() => toggle(it.id)} square />
              <div style={{ width: 72, flexShrink: 0 }} onClick={() => onProduct(it)}>
                <Placeholder label="" radius={8} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="prod-brand" style={{ fontSize: 10 }}>{it.brand}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.4,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {it.name}
                </div>
                {it.dawn && <div style={{ marginTop: 6 }}><Badge kind="dawn">✦ Dawn</Badge></div>}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
                  <span style={{ fontSize: 15, fontWeight: 800 }} className="num">{formatKRW(it.price)}</span>
                  <span style={{ fontSize: 10, color: 'var(--ink-4)', textDecoration: 'line-through' }} className="num">{formatKRW(it.was)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                  <Stepper value={it.qty} onChange={(q) => updateQty(it.id, q)} />
                  <button onClick={() => removeItem(it.id)} style={{ width: 32, height: 32, display: 'grid', placeItems: 'center', color: 'var(--ink-3)' }}>
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* recommendations */}
        <div className="divider-thick" />
        <div style={{ padding: '20px 16px' }}>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Frequently bought together</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', scrollbarWidth: 'none', margin: '0 -16px', padding: '0 16px 4px' }}>
            {PRODUCTS.slice(4).map(p => (
              <div key={p.id} style={{ width: 130, flexShrink: 0 }}>
                <ProductCard p={p} onTap={onProduct} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 120 }} />
      </div>

      {/* Bottom summary bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--line-2)',
        padding: '12px 16px 14px',
      }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', justifyContent: 'space-between' }}>
          <span>Items ({selectedItems.length})</span>
          <span className="num">{formatKRW(subtotal + discount)}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--sale)', display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
          <span>Discount</span>
          <span className="num">−{formatKRW(discount)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Total</span>
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }} className="num">{formatKRW(total)}</span>
        </div>
        <button className="btn btn-primary" style={{ width: '100%' }} disabled={selectedItems.length === 0} onClick={() => onCheckout(selectedItems)}>
          Checkout · {selectedItems.length} item{selectedItems.length !== 1 ? 's' : ''}
        </button>
      </div>
    </>
  );
};

// ── Checkout ──
const Checkout = ({ items, onBack, onComplete }) => {
  const [pay, setPay] = React.useState('card');
  const [dawn, setDawn] = React.useState(true);
  const [coupon, setCoupon] = React.useState(5000);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = dawn && subtotal < 50000 ? 3000 : 0;
  const dawnFee = 0;
  const total = subtotal - coupon + shipping + dawnFee;

  return (
    <>
      <div className="top-bar">
        <button onClick={onBack} style={{ width: 36, display: 'grid', placeItems: 'center' }}><Icon name="back" /></button>
        <div className="top-bar-title">Checkout</div>
        <div style={{ width: 36 }} />
      </div>
      <div className="screen-scroll">
        {/* Address */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', flex: 1 }}>Ship to</div>
            <button style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>Change</button>
          </div>
          <div style={{ padding: '14px', background: 'var(--bg-2)', borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Min Park</span>
              <span className="pill-tag">HOME</span>
              <span style={{ fontSize: 12, color: 'var(--ink-3)' }} className="num">010-3421-7788</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.4 }}>
              Teheran-ro 134, Gangnam-gu, Seoul 06233<br/>Apt 1502 — "leave at door, no ring"
            </div>
          </div>
        </div>

        <div className="divider-thick" />

        {/* Delivery mode */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Delivery</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { k: true, t: '✦ Dawn', s: 'Sat 7 AM', p: 'Free' },
              { k: false, t: 'Standard', s: 'Mon, Apr 21', p: 'Free' },
            ].map(o => (
              <button key={o.t} onClick={() => setDawn(o.k)} style={{
                padding: '12px', borderRadius: 12, textAlign: 'left',
                border: (dawn === o.k) ? '1.5px solid var(--accent)' : '1.5px solid var(--line)',
                background: (dawn === o.k) ? 'var(--accent-soft)' : '#fff'
              }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{o.t}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{o.s}</div>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 6 }}>{o.p}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        {/* Items */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Order ({items.length})</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map(it => (
              <div key={it.id} style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 56 }}><Placeholder label="" radius={6} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--ink-3)' }}>{it.brand}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.3,
                    display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{it.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4 }}>
                    <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>Qty {it.qty}</span>
                    <span style={{ fontSize: 13, fontWeight: 700 }} className="num">{formatKRW(it.price * it.qty)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        {/* Coupon */}
        <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="coupon" color="var(--accent)" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Coupon applied</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>3 available · 1 applied</div>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--sale)' }} className="num">−{formatKRW(coupon)}</span>
          <Icon name="chevR" size={16} color="#8E96A4" />
        </div>

        <div className="divider-thick" />

        {/* Payment */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Payment</div>
          {[
            { k: 'card', t: 'Credit card', s: 'Visa •• 4821' },
            { k: 'pay', t: 'yogo.pay', s: 'Balance ₩128,400' },
            { k: 'bank', t: 'Bank transfer', s: 'Shinhan · Instant' },
          ].map(o => (
            <button key={o.k} onClick={() => setPay(o.k)} style={{
              display: 'flex', alignItems: 'center', width: '100%',
              padding: '14px 0', borderBottom: '1px solid var(--line-2)',
              textAlign: 'left',
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: 999,
                border: pay === o.k ? '6px solid var(--accent)' : '2px solid var(--line)',
                marginRight: 12
              }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{o.t}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{o.s}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="divider-thick" />

        {/* Price breakdown */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Summary</div>
          {[
            ['Subtotal', formatKRW(subtotal)],
            ['Coupon', '−' + formatKRW(coupon), 'var(--sale)'],
            ['Shipping', shipping === 0 ? 'Free' : formatKRW(shipping)],
            ['Dawn fee', 'Free'],
          ].map(([k, v, c]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, color: c || 'var(--ink-2)' }}>
              <span>{k}</span><span className="num">{v}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', marginTop: 8, borderTop: '1px solid var(--line-2)', alignItems: 'baseline' }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Total</span>
            <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }} className="num">{formatKRW(total)}</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>
            You earn <span style={{ color: 'var(--accent)', fontWeight: 700 }} className="num">{Math.floor(total * 0.01).toLocaleString()} pts</span>
          </div>
        </div>
        <div style={{ height: 100 }} />
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: '#fff', borderTop: '1px solid var(--line-2)',
        padding: '12px 16px 14px',
      }}>
        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => onComplete({ total, items })}>
          Pay {formatKRW(total)}
        </button>
        <div style={{ fontSize: 10, color: 'var(--ink-4)', textAlign: 'center', marginTop: 8 }}>
          By placing this order you agree to our purchase terms.
        </div>
      </div>
    </>
  );
};

Object.assign(window, { Cart, Checkout });
