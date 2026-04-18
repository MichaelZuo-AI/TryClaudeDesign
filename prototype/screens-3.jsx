// ── Product Detail Page ──
const PDP = ({ product, onBack, onNav, addToCart }) => {
  const [imgIdx, setImgIdx] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [buyOpen, setBuyOpen] = React.useState(false);
  const [tab, setTab] = React.useState('info');
  const [fav, setFav] = React.useState(false);
  const scrollRef = React.useRef(null);
  const imgRef = React.useRef(null);
  const toast = useToast();
  const p = product;
  const images = [p.img, `${p.img} · angle`, `${p.img} · detail`, `${p.img} · in use`];

  const handleAddCart = (e) => {
    // flying dot animation from button to cart tab
    const rect = (e.currentTarget || e.target).getBoundingClientRect();
    const vp = document.querySelector('.viewport').getBoundingClientRect();
    const dot = document.createElement('div');
    dot.className = 'fly-dot';
    dot.style.left = (rect.left - vp.left + rect.width / 2 - 10) + 'px';
    dot.style.top = (rect.top - vp.top + rect.height / 2 - 10) + 'px';
    // target: cart tab at position x ≈ 241, y ≈ bottom
    dot.style.setProperty('--fx', (241 - (rect.left - vp.left)) + 'px');
    dot.style.setProperty('--fy', ((874 - 50) - (rect.top - vp.top)) + 'px');
    document.querySelector('.viewport').appendChild(dot);
    setTimeout(() => dot.remove(), 700);
    setTimeout(() => window.dispatchEvent(new CustomEvent('cart-ping')), 500);
    addToCart(p, qty);
    toast.push(`Added to cart · ${qty}`, { icon: '✓' });
    setBuyOpen(false);
  };

  return (
    <>
      <div className="top-bar" style={{
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        position: 'absolute', top: 0, left: 0, right: 0, borderBottom: 0
      }}>
        <button onClick={onBack} style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="back" />
        </button>
        <div style={{ flex: 1 }} />
        <button style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="search" />
        </button>
        <button style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="share" />
        </button>
        <button onClick={() => onNav('cart')} style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="cart" />
        </button>
      </div>

      <div ref={scrollRef} className="screen-scroll">
        {/* Image carousel */}
        <div ref={imgRef} style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--bg-2)' }}>
          <div style={{
            display: 'flex', height: '100%',
            transform: `translateX(-${imgIdx * 100}%)`,
            transition: 'transform .35s cubic-bezier(.2,.9,.3,1)'
          }}>
            {images.map((img, i) => (
              <div key={i} style={{ width: '100%', height: '100%', flexShrink: 0 }}>
                <Placeholder label={img} radius={0} stripe={135 + i * 20} />
              </div>
            ))}
          </div>
          {/* swipe zones */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
            <div style={{ flex: 1 }} onClick={() => setImgIdx(Math.max(0, imgIdx - 1))} />
            <div style={{ flex: 1 }} onClick={() => setImgIdx(Math.min(images.length - 1, imgIdx + 1))} />
          </div>
          <div style={{
            position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', gap: 4, padding: '5px 10px',
            background: 'rgba(10,12,20,0.55)', backdropFilter: 'blur(8px)',
            borderRadius: 999,
            fontSize: 11, color: '#fff', fontWeight: 600, fontVariantNumeric: 'tabular-nums',
          }}>
            {imgIdx + 1} / {images.length}
          </div>
        </div>

        {/* Title block */}
        <div style={{ padding: '20px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            {p.dawn && <Badge kind="dawn">✦ Dawn</Badge>}
            <Badge kind="member">Members –3%</Badge>
          </div>
          <div className="prod-brand" style={{ fontSize: 12 }}>{p.brand}</div>
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35, letterSpacing: '-0.01em', marginTop: 4 }}>
            {p.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 14 }}>
            <span style={{ fontSize: 13, color: 'var(--ink-4)', textDecoration: 'line-through' }}>
              {formatKRW(p.was)}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--sale)' }}>{p.discount}%</span>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }} className="num">{formatKRW(p.price)}</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 6 }}>
            Members pay <span className="num" style={{ fontWeight: 700, color: 'var(--accent)' }}>{formatKRW(Math.round(p.price * 0.97))}</span>
          </div>
        </div>

        <div className="divider" />

        {/* Delivery / dawn cut-off */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <Icon name="dawn" color="var(--dawn)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                Dawn delivery — arrives <span style={{ color: 'var(--dawn)' }}>Sat, Apr 19 by 7 AM</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>
                Order within <span style={{ fontWeight: 700, color: 'var(--ink-1)' }}>5h 23m</span> · Free on orders over ₩50,000
              </div>
            </div>
            <Icon name="chevR" size={16} color="#8E96A4" />
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <Icon name="coupon" color="var(--accent)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>3 coupons available — save up to ₩18,000</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>Stackable with member discount</div>
            </div>
            <Icon name="chevR" size={16} color="#8E96A4" />
          </div>
        </div>

        <div className="divider-thick" />

        {/* Option tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--line-2)', position: 'sticky', top: 0, background: '#fff', zIndex: 5 }}>
          {[
            { k: 'info', l: 'Details' },
            { k: 'spec', l: 'Specs' },
            { k: 'reviews', l: `Reviews (${p.reviews.toLocaleString()})` },
            { k: 'qa', l: 'Q&A' },
          ].map(t => (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              flex: 1, height: 44, fontSize: 13, fontWeight: 600,
              color: tab === t.k ? 'var(--ink-1)' : 'var(--ink-3)',
              borderBottom: tab === t.k ? '2px solid var(--ink-1)' : '2px solid transparent',
            }}>{t.l}</button>
          ))}
        </div>

        {tab === 'info' && (
          <div style={{ padding: 16 }}>
            <Placeholder label="lifestyle shot · on-desk" ratio="4 / 3" radius={12} />
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 22, lineHeight: 1.25 }}>
              Hear what you've been missing.
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.6, marginTop: 10 }}>
              Six-mic array, 36-hour battery, and the smoothest active noise cancellation in the category. Adaptive EQ tunes to the shape of your ears in under a second.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 20 }}>
              <Placeholder label="detail · drivers" ratio="1 / 1" />
              <Placeholder label="detail · case" ratio="1 / 1" />
            </div>
          </div>
        )}
        {tab === 'spec' && (
          <div style={{ padding: 16 }}>
            {[
              ['Driver', '11mm dynamic + BA tweeter'],
              ['Codecs', 'LDAC, AAC, SBC'],
              ['Battery', '9h buds · 36h with case'],
              ['Charging', 'USB-C · Qi wireless'],
              ['Water', 'IPX5 sweat & splash'],
              ['Weight', '5.4g per earbud'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', padding: '12px 0', borderBottom: '1px solid var(--line-2)', fontSize: 13 }}>
                <div style={{ width: 100, color: 'var(--ink-3)' }}>{k}</div>
                <div style={{ flex: 1, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
        )}
        {tab === 'reviews' && (
          <ReviewsInline product={p} onNav={onNav} />
        )}
        {tab === 'qa' && (
          <div style={{ padding: 16 }}>
            {['Does it work with my Galaxy S24?','How long does the case hold charge?','Is the multipoint stable on Mac + iPhone?'].map((q, i) => (
              <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid var(--line-2)' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Q. {q}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>2 answers · asked 3 days ago</div>
              </div>
            ))}
          </div>
        )}
        <div style={{ height: 90 }} />
      </div>

      {/* sticky bottom bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--line-2)',
        display: 'flex', gap: 10, padding: '10px 16px 12px',
      }}>
        <button onClick={() => setFav(!fav)} style={{
          width: 48, height: 52, borderRadius: 12, border: '1px solid var(--line)',
          display: 'grid', placeItems: 'center', color: fav ? 'var(--sale)' : 'var(--ink-2)'
        }}>
          <Icon name={fav ? 'heartFill' : 'heart'} size={22} />
        </button>
        <button className="btn btn-line" style={{ flex: 1, height: 52, borderRadius: 12, fontSize: 14, fontWeight: 700 }} onClick={() => setBuyOpen(true)}>
          Add to cart
        </button>
        <button className="btn btn-primary" style={{ flex: 1.2 }}>
          Buy now
        </button>
      </div>

      {buyOpen && (
        <>
          <div className="sheet-backdrop" onClick={() => setBuyOpen(false)} />
          <div className="sheet">
            <div className="sheet-grabber" />
            <div style={{ padding: '16px', fontSize: 14, fontWeight: 700 }}>
              Select quantity
            </div>
            <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', background: 'var(--bg-2)', borderRadius: 12 }}>
                <div style={{ width: 60 }}><Placeholder label="" radius={8} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, marginTop: 4 }} className="num">{formatKRW(p.price)}</div>
                </div>
                <Stepper value={qty} onChange={setQty} />
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>Subtotal</span>
                <span style={{ fontSize: 20, fontWeight: 800 }} className="num">{formatKRW(p.price * qty)}</span>
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAddCart}>
                Add to cart · {formatKRW(p.price * qty)}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

// Reviews inline (PDP tab)
const ReviewsInline = ({ product, onNav }) => {
  const bars = [
    [5, 78], [4, 14], [3, 5], [2, 2], [1, 1],
  ];
  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 16, padding: '16px', background: 'var(--bg-2)', borderRadius: 12 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }} className="num">{product.rating}</div>
          <div style={{ color: 'var(--warn)', fontSize: 12, marginTop: 4 }}>★★★★★</div>
          <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }} className="num">
            {product.reviews.toLocaleString()} reviews
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
          {bars.map(([n, pct]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 10, width: 10, color: 'var(--ink-3)' }}>{n}</span>
              <div style={{ flex: 1, height: 4, background: '#E7E9EE', borderRadius: 2 }}>
                <div style={{ width: `${pct}%`, height: '100%', background: 'var(--warn)', borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 10, color: 'var(--ink-3)', width: 24, textAlign: 'right' }} className="num">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* photo reviews strip */}
      <div style={{ display: 'flex', gap: 6, marginTop: 16, overflowX: 'auto', scrollbarWidth: 'none', margin: '16px -16px 0', padding: '0 16px' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ width: 78, flexShrink: 0 }}>
            <Placeholder label="" radius={8} />
          </div>
        ))}
      </div>

      {/* individual reviews */}
      <div style={{ marginTop: 20 }}>
        {[
          { name: 'j***g', rating: 5, date: 'Apr 15, 2026', ver: 'Color: Graphite', body: 'Dawn delivery is no joke — ordered at 11 PM, had them by 6:30 AM. Sound is warm but detailed. ANC cuts ~80% of subway noise.', imgs: 2 },
          { name: 'sarah_k', rating: 4, date: 'Apr 12, 2026', ver: 'Color: Ivory', body: 'Great battery. Wish the case were a bit smaller. App is clean.', imgs: 0 },
          { name: '윤***', rating: 5, date: 'Apr 10, 2026', ver: 'Color: Graphite', body: 'Perfect fit, tested with 4 ear tips in the box. Multipoint works flawlessly across Mac + iPhone.', imgs: 3 },
        ].map((r, i) => (
          <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid var(--line-2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 999, background: 'var(--bg-3)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: 10, color: 'var(--ink-4)' }}>{r.ver} · {r.date}</div>
              </div>
              <div style={{ color: 'var(--warn)', fontSize: 12 }}>
                {'★'.repeat(r.rating)}<span style={{ color: 'var(--line)' }}>{'★'.repeat(5 - r.rating)}</span>
              </div>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>{r.body}</div>
            {r.imgs > 0 && (
              <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                {Array.from({ length: r.imgs }).map((_, j) => (
                  <div key={j} style={{ width: 64, height: 64 }}>
                    <Placeholder label="" radius={6} />
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', gap: 14, marginTop: 10, fontSize: 11, color: 'var(--ink-3)' }}>
              <span>👍 Helpful (24)</span>
              <span>💬 Reply</span>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-line" style={{ width: '100%', marginTop: 12 }} onClick={() => onNav('reviews')}>
        See all {product.reviews.toLocaleString()} reviews
      </button>
    </div>
  );
};

Object.assign(window, { PDP, ReviewsInline });
