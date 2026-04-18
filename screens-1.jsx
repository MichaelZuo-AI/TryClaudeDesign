// ── Onboarding ──
const Onboarding = ({ onDone }) => {
  const [step, setStep] = React.useState(0);
  const [phone, setPhone] = React.useState('');
  const slides = [
    { t: 'Tech, delivered by dawn.', s: 'Order by midnight, unbox by 7 AM. Free on orders over ₩50,000.', stripe: 135 },
    { t: 'Every spec. Every review.', s: 'Verified buyer reviews, side-by-side comparisons, price history.', stripe: 90 },
    { t: 'Members save more.', s: 'Tier pricing, stackable coupons, and exclusive early drops.', stripe: 45 },
  ];
  if (step < 3) {
    const sl = slides[step];
    return (
      <div className="screen" style={{ background: '#fff' }}>
        <div className="safe-top" />
        <div style={{ display: 'flex', padding: '8px 16px', gap: 4, alignItems: 'center' }}>
          {slides.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i <= step ? 'var(--ink-1)' : 'var(--line)'
            }} />
          ))}
          <button style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 12 }}
            onClick={() => setStep(3)}>Skip</button>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 24px 0' }}>
          <Placeholder label={`illustration · slide ${step + 1}`} ratio="4 / 5" stripe={sl.stripe} radius={20} />
          <div style={{ marginTop: 32 }}>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              {sl.t}
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: 'var(--ink-3)', lineHeight: 1.5 }}>
              {sl.s}
            </div>
          </div>
        </div>
        <div style={{ padding: '16px 16px 24px' }}>
          <button className="btn btn-primary" style={{ width: '100%' }}
            onClick={() => setStep(step + 1)}>
            {step < 2 ? 'Next' : 'Get started'}
          </button>
        </div>
      </div>
    );
  }
  // Login
  return (
    <div className="screen" style={{ background: '#fff' }}>
      <div className="safe-top" />
      <div style={{ padding: '8px 16px' }}>
        <button onClick={() => setStep(0)} style={{ width: 40, height: 40, display: 'grid', placeItems: 'center' }}>
          <Icon name="back" />
        </button>
      </div>
      <div style={{ flex: 1, padding: '24px 24px 0' }}>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Sign in or sign up</div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 8 }}>
          Enter your mobile number to continue.
        </div>

        <div style={{ marginTop: 32, display: 'flex', gap: 8 }}>
          <div style={{
            width: 80, height: 52, borderRadius: 12, background: 'var(--bg-2)',
            display: 'grid', placeItems: 'center', fontSize: 14, fontWeight: 600
          }}>+82 ▾</div>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
            placeholder="010 0000 0000"
            style={{
              flex: 1, height: 52, borderRadius: 12, background: 'var(--bg-2)',
              padding: '0 16px', fontSize: 15, border: 0, outline: 'none',
              fontVariantNumeric: 'tabular-nums', letterSpacing: '0.02em'
            }}
          />
        </div>

        <div style={{ marginTop: 20, fontSize: 12, color: 'var(--ink-4)', lineHeight: 1.5 }}>
          By continuing you agree to our <span style={{ color: 'var(--ink-2)', textDecoration: 'underline' }}>Terms</span> and <span style={{ color: 'var(--ink-2)', textDecoration: 'underline' }}>Privacy Policy</span>.
        </div>

        <div style={{ margin: '32px 0 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          <span style={{ fontSize: 11, color: 'var(--ink-4)', letterSpacing: '0.1em' }}>OR CONTINUE WITH</span>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { n: 'Apple', bg: '#000', c: '#fff' },
            { n: 'Email', bg: 'var(--bg-2)', c: 'var(--ink-1)' },
            { n: 'Passkey', bg: 'var(--bg-2)', c: 'var(--ink-1)' },
          ].map(o => (
            <button key={o.n} className="btn" style={{ background: o.bg, color: o.c, height: 48, width: '100%', borderRadius: 12, fontSize: 14 }}>
              Continue with {o.n}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px 24px' }}>
        <button
          className="btn btn-primary"
          disabled={phone.length < 10}
          onClick={onDone}
          style={{ width: '100%' }}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

// ── Home ──
const Home = ({ onNav, onProduct }) => {
  const scrollRef = React.useRef(null);
  const toast = useToast();
  const { pulling } = usePullToRefresh(scrollRef, () => toast.push('Feed refreshed'));
  const [cat, setCat] = React.useState('all');

  return (
    <>
      {/* top bar */}
      <div className="top-bar clear" style={{ borderBottom: 0 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          yogo<span style={{ color: 'var(--accent)' }}>.</span>
        </div>
        <div className="search-box" onClick={() => onNav('search')}>
          <Icon name="search" size={16} stroke={2} color="#5A6170" />
          <span style={{ flex: 1 }}>Search earbuds, laptops, monitors…</span>
          <Icon name="camera" size={16} stroke={1.8} color="#5A6170" />
        </div>
        <button style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', position: 'relative' }}>
          <Icon name="bell" stroke={1.8} />
          <span style={{ position: 'absolute', top: 4, right: 4, width: 6, height: 6, borderRadius: 999, background: 'var(--sale)' }} />
        </button>
      </div>

      <div ref={scrollRef} className="screen-scroll">
        <div className={`ptr ${pulling ? 'active' : ''}`}>
          <span className="spin" /> Refreshing…
        </div>

        {/* category chips */}
        <div style={{ padding: '12px 0 4px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          <div style={{ display: 'flex', gap: 6, padding: '0 16px', width: 'max-content' }}>
            {CATEGORIES.map(c => (
              <button
                key={c.key}
                className={`chip ${cat === c.key ? 'active' : ''}`}
                onClick={() => setCat(c.key)}
              >{c.label}</button>
            ))}
          </div>
        </div>

        {/* hero promo */}
        <div style={{ padding: '12px 16px 0' }}>
          <div style={{
            borderRadius: 16, overflow: 'hidden', position: 'relative',
            background: 'linear-gradient(135deg, #0B0D12 0%, #1A2340 100%)',
            color: '#fff', padding: '20px 20px 18px',
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.7)' }}>
              <span style={{ width: 14, height: 1, background: 'currentColor' }} />
              WEEK 16 · APR
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Flagship audio,<br/>up to <span style={{ color: '#7FA5FF' }}>32% off</span>.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
              <button className="btn" style={{ background: '#fff', color: '#0B0D12', height: 34, padding: '0 14px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>
                Shop now →
              </button>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                ends Sun · 3d 14h left
              </div>
            </div>
            <div style={{ position: 'absolute', right: -30, bottom: -40, width: 180, height: 180, borderRadius: 999, background: 'rgba(127,165,255,0.15)', filter: 'blur(20px)' }} />
          </div>
        </div>

        {/* dawn delivery strip */}
        <div style={{ padding: '18px 16px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: 'var(--dawn)', textTransform: 'uppercase' }}>
                ✦ Dawn delivery
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em', marginTop: 2 }}>
                Order in 5h 23m — arrive by 7 AM
              </div>
            </div>
            <button style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600 }}>See all ›</button>
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', scrollbarWidth: 'none', margin: '0 -16px', padding: '0 16px' }}>
            {PRODUCTS.filter(p => p.dawn).map(p => (
              <div key={p.id} style={{ width: 138, flexShrink: 0 }}>
                <ProductCard p={p} onTap={onProduct} />
              </div>
            ))}
          </div>
        </div>

        <div className="divider-thick" style={{ margin: '16px 0 0' }} />

        {/* daily deal */}
        <div style={{ padding: '20px 16px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em' }}>Today's deal</div>
            <div style={{ fontSize: 12, color: 'var(--sale)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
              ends in 08 : 24 : 13
            </div>
          </div>
          <div className="prod-card" style={{ gap: 12 }} onClick={() => onProduct(PRODUCTS[0])}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 120, flexShrink: 0 }}>
                <Placeholder label={PRODUCTS[0].img} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '4px 0' }}>
                <div>
                  <div className="prod-brand">{PRODUCTS[0].brand}</div>
                  <div className="prod-title" style={{ fontSize: 14 }}>{PRODUCTS[0].name}</div>
                </div>
                <div>
                  <div className="prod-price-row">
                    <span className="prod-discount" style={{ fontSize: 18 }}>{PRODUCTS[0].discount}%</span>
                    <span className="prod-price num" style={{ fontSize: 18 }}>{formatKRW(PRODUCTS[0].price)}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>
                    ★ {PRODUCTS[0].rating} · {PRODUCTS[0].reviews.toLocaleString()} reviews
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                  <div style={{ flex: 1, height: 6, borderRadius: 999, background: 'var(--bg-2)', overflow: 'hidden' }}>
                    <div style={{ width: '72%', height: '100%', background: 'var(--sale)', borderRadius: 999 }} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', marginLeft: 8, fontWeight: 600 }}>72% sold</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="divider-thick" style={{ margin: '20px 0 0' }} />

        {/* trending grid */}
        <div style={{ padding: '20px 16px 20px' }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 12 }}>
            Trending now
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {PRODUCTS.slice(1).map(p => (
              <ProductCard key={p.id} p={p} onTap={onProduct} />
            ))}
          </div>
        </div>

        <div style={{ height: 12 }} />
      </div>
    </>
  );
};

Object.assign(window, { Onboarding, Home });
