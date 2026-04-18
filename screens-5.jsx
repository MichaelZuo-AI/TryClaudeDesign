// ── Order Complete ──
const OrderComplete = ({ order, onNav }) => {
  const [checked, setChecked] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setChecked(1), 200);
    return () => clearTimeout(t);
  }, []);
  const orderNo = 'YG-2026-' + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="screen" style={{ background: 'var(--bg-2)' }}>
      <div className="safe-top" />
      <div style={{ padding: '0 16px' }}>
        <button onClick={() => onNav('home')} style={{ width: 40, height: 40, display: 'grid', placeItems: 'center' }}>
          <Icon name="close" />
        </button>
      </div>
      <div className="screen-scroll" style={{ padding: '8px 16px 24px' }}>
        <div style={{ padding: '32px 16px 24px', textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, borderRadius: 999, background: 'var(--accent)',
            display: 'grid', placeItems: 'center', margin: '0 auto',
            transform: checked ? 'scale(1)' : 'scale(0)', transition: 'transform .4s cubic-bezier(.3,1.4,.5,1)',
          }}>
            <Icon name="check" size={36} color="#fff" stroke={3} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 18 }}>
            Order placed
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6, lineHeight: 1.5 }}>
            Thanks, Min. We'll prep this for dawn delivery.
          </div>
        </div>

        <div style={{ background: '#fff', borderRadius: 16, padding: 16 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 14, borderBottom: '1px solid var(--line-2)' }}>
            <Icon name="dawn" color="var(--dawn)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Arrives <span style={{ color: 'var(--dawn)' }}>Sat, Apr 19 by 7 AM</span></div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>Dawn delivery · contactless</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', fontSize: 13 }}>
            <span style={{ color: 'var(--ink-3)' }}>Order number</span>
            <span style={{ fontWeight: 600 }} className="num">{orderNo}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 0 12px', fontSize: 13 }}>
            <span style={{ color: 'var(--ink-3)' }}>Paid</span>
            <span style={{ fontWeight: 700 }} className="num">{formatKRW(order.total)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0', fontSize: 13 }}>
            <span style={{ color: 'var(--ink-3)' }}>Points earned</span>
            <span style={{ fontWeight: 700, color: 'var(--accent)' }} className="num">+{Math.floor(order.total * 0.01).toLocaleString()}</span>
          </div>
        </div>

        {/* delivery timeline */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginTop: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>
            Delivery tracking
          </div>
          {[
            { t: 'Order placed', s: 'Apr 18 · 6:42 PM', done: true },
            { t: 'Preparing for dawn dispatch', s: 'Est. tonight 11 PM', done: false },
            { t: 'Out for delivery', s: 'Sat 5 AM', done: false },
            { t: 'Delivered', s: 'Sat by 7 AM', done: false },
          ].map((s, i, arr) => (
            <div key={i} style={{ display: 'flex', gap: 12, position: 'relative', paddingBottom: i < arr.length - 1 ? 16 : 0 }}>
              <div style={{
                width: 18, height: 18, borderRadius: 999,
                background: s.done ? 'var(--accent)' : '#fff',
                border: s.done ? 'none' : '2px solid var(--line)',
                display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 1,
              }}>
                {s.done && <Icon name="check" size={10} stroke={3} color="#fff" />}
              </div>
              {i < arr.length - 1 && (
                <div style={{
                  position: 'absolute', left: 8, top: 22, bottom: 4, width: 2,
                  background: s.done ? 'var(--accent)' : 'var(--line-2)'
                }} />
              )}
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{s.t}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{s.s}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button className="btn btn-line" style={{ flex: 1 }} onClick={() => onNav('my')}>View order</button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onNav('home')}>Keep shopping</button>
        </div>
      </div>
    </div>
  );
};

// ── Live Commerce ──
const Live = ({ onProduct, onNav }) => {
  const [hearts, setHearts] = React.useState([]);
  const [viewers, setViewers] = React.useState(3421);
  const [msgs, setMsgs] = React.useState([
    { u: 'soyoung', m: 'is this available in ivory?', c: '#FF6F91' },
    { u: '민재', m: 'just bought 2 🔥', c: '#7FA5FF' },
    { u: 'alex.k', m: 'how is the ANC on subway?', c: '#FFD166' },
    { u: 'jy_park', m: 'code PLEASE', c: '#0BA56A' },
  ]);
  React.useEffect(() => {
    const iv = setInterval(() => {
      setViewers(v => v + Math.floor(Math.random() * 8) - 2);
    }, 2500);
    return () => clearInterval(iv);
  }, []);
  React.useEffect(() => {
    const sample = [
      { u: 'hyunji', m: 'wait is the discount live?', c: '#FFD166' },
      { u: 'm_oh', m: 'dawn delivery confirmed?', c: '#7FA5FF' },
      { u: 'siwoo', m: '너무 좋네', c: '#FF6F91' },
      { u: 'nova', m: 'add to cart done ✓', c: '#0BA56A' },
    ];
    const iv = setInterval(() => {
      setMsgs(m => [...m.slice(-8), sample[Math.floor(Math.random() * sample.length)]]);
    }, 2300);
    return () => clearInterval(iv);
  }, []);

  const popHeart = () => {
    const id = Math.random();
    setHearts(h => [...h, id]);
    setTimeout(() => setHearts(h => h.filter(x => x !== id)), 1800);
  };

  const pinned = PRODUCTS[0];

  return (
    <div className="screen" style={{ background: '#0B0D12' }}>
      {/* full-bleed video placeholder */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #1a2340 0%, #0B0D12 50%, #1A1530 100%)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0 8px, transparent 8px 16px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '40%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'SF Mono, ui-monospace, Menlo, monospace', fontSize: 10,
          color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em',
        }}>
          live stream · host + host demoing earbuds
        </div>
      </div>

      {/* top overlay */}
      <div className="safe-top" style={{ position: 'relative', zIndex: 5 }} />
      <div style={{ position: 'relative', zIndex: 5, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={() => onNav('home')} style={{
          width: 36, height: 36, borderRadius: 999, background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', color: '#fff'
        }}>
          <Icon name="close" color="#fff" />
        </button>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px 6px 6px', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', borderRadius: 999 }}>
          <div style={{ width: 28, height: 28, borderRadius: 999, background: '#444' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>LUMENX Official</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>Ha-eun + Sujin</div>
          </div>
          <button style={{
            height: 26, padding: '0 12px', borderRadius: 999, background: '#fff', color: '#0B0D12',
            fontSize: 11, fontWeight: 700
          }}>+ Follow</button>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={{ background: 'var(--sale)', color: '#fff', fontSize: 10, fontWeight: 800, padding: '4px 8px', borderRadius: 4, letterSpacing: '0.08em' }}>● LIVE</div>
          <div style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 4 }} className="num">
            👁 {viewers.toLocaleString()}
          </div>
        </div>
      </div>

      {/* bottom chat + pinned product */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 5 }}>
        <div style={{
          padding: '12px 16px 8px', display: 'flex', flexDirection: 'column', gap: 6,
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
        }}>
          {msgs.slice(-5).map((m, i) => (
            <div key={i + m.u} style={{
              display: 'flex', gap: 6, alignItems: 'flex-start',
              animation: 'toast-in .3s ease',
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: m.c }}>{m.u}</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)' }}>{m.m}</span>
            </div>
          ))}
        </div>

        {/* pinned product */}
        <div style={{ padding: '8px 16px 8px' }}>
          <div
            onClick={() => onProduct(pinned)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: 8,
              background: 'rgba(255,255,255,0.95)', borderRadius: 12,
              boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            }}>
            <div style={{ width: 50, height: 50, flexShrink: 0 }}>
              <Placeholder label="" radius={6} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 2 }}>
                <span className="pill-tag" style={{ background: '#FFE9EC', color: 'var(--sale)' }}>LIVE ONLY</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, lineHeight: 1.3,
                display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {pinned.name}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--sale)' }}>32%</span>
                <span style={{ fontSize: 12, fontWeight: 800 }} className="num">{formatKRW(169000)}</span>
              </div>
            </div>
            <button className="btn" style={{ background: 'var(--sale)', color: '#fff', height: 36, padding: '0 14px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>
              Buy
            </button>
          </div>
        </div>

        {/* input row */}
        <div style={{
          padding: '8px 16px 14px',
          display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <div style={{
            flex: 1, height: 36, padding: '0 14px',
            background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 999, color: 'rgba(255,255,255,0.6)', fontSize: 12,
            display: 'flex', alignItems: 'center',
          }}>Say something…</div>
          <button style={{ width: 36, height: 36, borderRadius: 999, background: 'rgba(255,255,255,0.15)', display: 'grid', placeItems: 'center' }}>
            <Icon name="gift" size={18} color="#fff" />
          </button>
          <button onClick={popHeart} style={{ width: 36, height: 36, borderRadius: 999, background: 'rgba(255,255,255,0.15)', display: 'grid', placeItems: 'center', position: 'relative' }}>
            <Icon name="heartFill" size={18} color="#FF5B8A" />
            {hearts.map((id, i) => (
              <span key={id} style={{
                position: 'absolute', left: 8, bottom: 8, color: '#FF5B8A',
                fontSize: 16 + (i % 3) * 4,
                animation: 'heart-float 1.8s ease-out forwards',
                pointerEvents: 'none',
              }}>♥</span>
            ))}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes heart-float {
          0% { opacity: 1; transform: translate(0, 0) scale(0.8); }
          30% { opacity: 1; transform: translate(-20px, -60px) scale(1.2); }
          100% { opacity: 0; transform: translate(20px, -180px) scale(0.8); }
        }
      `}</style>
    </div>
  );
};

// ── All Reviews ──
const Reviews = ({ product, onBack }) => {
  const [filter, setFilter] = React.useState('all');
  return (
    <>
      <div className="top-bar">
        <button onClick={onBack} style={{ width: 36, display: 'grid', placeItems: 'center' }}><Icon name="back" /></button>
        <div className="top-bar-title">Reviews</div>
        <div style={{ width: 36 }} />
      </div>
      <div className="screen-scroll">
        <ReviewsInline product={product || PRODUCTS[0]} onNav={() => {}} />
      </div>
    </>
  );
};

// ── My Page ──
const MyPage = ({ onNav, onProduct }) => {
  const stats = [
    { k: 'To pay', v: 0 },
    { k: 'Preparing', v: 1 },
    { k: 'Shipping', v: 0 },
    { k: 'Delivered', v: 12 },
  ];
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-title" style={{ textAlign: 'left' }}>My</div>
        <button style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}><Icon name="bell" /></button>
        <button style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}><Icon name="menu" /></button>
      </div>
      <div className="screen-scroll">
        {/* profile */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: 'linear-gradient(135deg, #7FA5FF, #1E4BFF)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 17, fontWeight: 800 }}>Min Park</span>
                <Badge kind="member">GOLD</Badge>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700 }} className="num">12,480</span> pts · Next tier 520 pts away
              </div>
            </div>
            <Icon name="chevR" size={18} color="#8E96A4" />
          </div>

          {/* tier bar */}
          <div style={{ marginTop: 14, height: 5, background: 'var(--bg-2)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: '72%', height: '100%', background: 'linear-gradient(90deg, #7FA5FF, var(--accent))', borderRadius: 999 }} />
          </div>
        </div>

        <div className="divider-thick" />

        {/* orders */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>My orders</span>
            <button style={{ fontSize: 12, color: 'var(--ink-3)' }}>See all ›</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {stats.map(s => (
              <div key={s.k} style={{ textAlign: 'center', padding: '14px 4px', background: 'var(--bg-2)', borderRadius: 10 }}>
                <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }} className="num">{s.v}</div>
                <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 3, fontWeight: 600 }}>{s.k}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="divider-thick" />

        {/* quick actions */}
        <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          {[
            { i: 'coupon', l: 'Coupons', v: '3' },
            { i: 'point', l: 'Points', v: '12,480' },
            { i: 'heart', l: 'Wishlist', v: '27' },
            { i: 'ticket', l: 'Vouchers', v: '1' },
          ].map(a => (
            <div key={a.l} style={{ textAlign: 'center' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--bg-2)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
                <Icon name={a.i} color="var(--ink-1)" />
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>{a.l}</div>
              <div style={{ fontSize: 11, fontWeight: 700 }} className="num">{a.v}</div>
            </div>
          ))}
        </div>

        <div className="divider-thick" />

        {/* Settings list */}
        <div style={{ padding: '8px 0' }}>
          {[
            { i: 'map', l: 'Shipping addresses', s: '3 saved' },
            { i: 'cart', l: 'Payment methods', s: 'Visa •• 4821 · yogo.pay' },
            { i: 'truck', l: 'Delivery preferences', s: 'Dawn by default' },
            { i: 'mail', l: 'Notifications', s: 'Orders, drops, deals' },
            { i: 'lock', l: 'Privacy & security' },
            { i: 'phone', l: 'Customer support' },
          ].map((r, i, arr) => (
            <div key={r.l} style={{
              display: 'flex', alignItems: 'center', padding: '14px 16px',
              borderBottom: i < arr.length - 1 ? '1px solid var(--line-2)' : 0,
            }}>
              <div style={{ width: 28, display: 'grid', placeItems: 'center' }}><Icon name={r.i} size={18} color="var(--ink-2)" /></div>
              <div style={{ flex: 1, marginLeft: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{r.l}</div>
                {r.s && <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{r.s}</div>}
              </div>
              <Icon name="chevR" size={16} color="#8E96A4" />
            </div>
          ))}
        </div>

        {/* Recently viewed */}
        <div className="divider-thick" />
        <div style={{ padding: '20px 16px 16px' }}>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Recently viewed</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', scrollbarWidth: 'none', margin: '0 -16px', padding: '0 16px 4px' }}>
            {PRODUCTS.slice(0, 5).map(p => (
              <div key={p.id} style={{ width: 110, flexShrink: 0 }}>
                <ProductCard p={p} onTap={onProduct} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ padding: '0 16px 40px', fontSize: 10, color: 'var(--ink-4)', textAlign: 'center' }}>
          yogo · v4.12.0 · © 2026
        </div>
      </div>
    </>
  );
};

Object.assign(window, { OrderComplete, Live, Reviews, MyPage });
