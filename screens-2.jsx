// ── Category browse ──
const Category = ({ onProduct, onNav }) => {
  const [cat, setCat] = React.useState('audio');
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-title" style={{ textAlign: 'left' }}>Category</div>
        <button onClick={() => onNav('search')} style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="search" />
        </button>
        <button onClick={() => onNav('cart')} style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
          <Icon name="cart" />
        </button>
      </div>
      <div className="screen-scroll" style={{ display: 'flex' }}>
        {/* left rail */}
        <div style={{
          width: 96, background: 'var(--bg-2)', flexShrink: 0,
          display: 'flex', flexDirection: 'column', padding: '4px 0'
        }}>
          {CATEGORIES.map(c => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              style={{
                height: 56, padding: '0 10px',
                fontSize: 12, fontWeight: cat === c.key ? 700 : 500,
                color: cat === c.key ? 'var(--ink-1)' : 'var(--ink-3)',
                background: cat === c.key ? '#fff' : 'transparent',
                textAlign: 'left',
                borderLeft: cat === c.key ? '2px solid var(--accent)' : '2px solid transparent',
              }}
            >{c.label}</button>
          ))}
        </div>
        {/* right pane */}
        <div style={{ flex: 1, padding: 14, overflow: 'auto' }}>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>
            {CATEGORIES.find(c => c.key === cat)?.label}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
            {['Earbuds','Headphones','Speakers','Studio','Mic','DAC'].map(s => (
              <div key={s} style={{
                aspectRatio: '1 / 1', borderRadius: 10,
                backgroundImage: 'repeating-linear-gradient(135deg, #EEF1F6 0 8px, #E5E9F0 8px 16px)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', alignItems: 'flex-end', padding: 8,
              }}>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{s}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Top in category
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {PRODUCTS.slice(0, 4).map(p => (
              <div key={p.id} onClick={() => onProduct(p)} style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 80, flexShrink: 0 }}>
                  <Placeholder label="" radius={8} />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div className="prod-brand" style={{ fontSize: 10 }}>{p.brand}</div>
                  <div className="prod-title" style={{ fontSize: 12 }}>{p.name}</div>
                  <div className="prod-price-row">
                    <span className="prod-discount" style={{ fontSize: 13 }}>{p.discount}%</span>
                    <span className="prod-price num" style={{ fontSize: 13 }}>{formatKRW(p.price)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

// ── Search + Results ──
const Search = ({ onBack, onProduct, onNav }) => {
  const [q, setQ] = React.useState('');
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [sort, setSort] = React.useState('relevance');
  const [onlyDawn, setOnlyDawn] = React.useState(false);
  const inputRef = React.useRef(null);
  React.useEffect(() => { inputRef.current?.focus(); }, []);

  const recent = ['Airpods Pro', 'OLED monitor', 'mechanical keyboard', 'SSD 2TB'];
  const trending = ['noise canceling earbuds', '4K OLED', 'ultralight laptop', 'gaming mouse', 'dawn delivery'];

  const showResults = q.length > 0;
  const results = PRODUCTS.filter(p => (!onlyDawn || p.dawn));

  return (
    <>
      <div className="top-bar">
        <button onClick={onBack} style={{ width: 32, display: 'grid', placeItems: 'center' }}>
          <Icon name="back" />
        </button>
        <div className="search-box" style={{ background: 'var(--bg-2)' }}>
          <Icon name="search" size={16} stroke={2} color="#5A6170" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, brands…"
          />
          {q && <button onClick={() => setQ('')}><Icon name="close" size={14} /></button>}
          <Icon name="mic" size={16} stroke={1.8} color="#5A6170" />
        </div>
      </div>
      <div className="screen-scroll">
        {!showResults ? (
          <div style={{ padding: '16px 16px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Recent</div>
              <button style={{ fontSize: 11, color: 'var(--ink-3)' }}>Clear all</button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
              {recent.map(r => (
                <button key={r} className="chip line" onClick={() => setQ(r)}>
                  {r} <Icon name="close" size={12} stroke={2} />
                </button>
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Trending in tech</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {trending.map((t, i) => (
                <button key={t} onClick={() => setQ(t)} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 0', textAlign: 'left',
                }}>
                  <span style={{ width: 18, fontSize: 13, fontWeight: 800, color: i < 3 ? 'var(--accent)' : 'var(--ink-3)' }}>
                    {i + 1}
                  </span>
                  <span style={{ flex: 1, fontSize: 14 }}>{t}</span>
                  {i < 2 && <Icon name="fire" size={14} color="#F23648" />}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                className={`chip ${onlyDawn ? 'active' : 'line'}`}
                onClick={() => setOnlyDawn(!onlyDawn)}
              >✦ Dawn only</button>
              <button className="chip line" onClick={() => setFilterOpen(true)}>
                <Icon name="filter" size={13} stroke={2} /> Filter
              </button>
              <div style={{ flex: 1 }} />
              <button className="chip line" onClick={() => setFilterOpen(true)}>
                <Icon name="sort" size={13} stroke={2} /> {sort}
              </button>
            </div>
            <div style={{ padding: '10px 16px 4px', fontSize: 12, color: 'var(--ink-3)' }}>
              <span className="num">{results.length.toLocaleString()}</span> results for "<span style={{ color: 'var(--ink-1)', fontWeight: 600 }}>{q}</span>"
            </div>
            <div style={{ padding: '12px 16px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {results.map(p => <ProductCard key={p.id} p={p} onTap={onProduct} />)}
            </div>
          </>
        )}
      </div>

      {filterOpen && (
        <>
          <div className="sheet-backdrop" onClick={() => setFilterOpen(false)} />
          <div className="sheet" style={{ maxHeight: '75%' }}>
            <div className="sheet-grabber" />
            <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px 8px' }}>
              <div style={{ fontSize: 16, fontWeight: 800, flex: 1 }}>Filter & sort</div>
              <button onClick={() => setFilterOpen(false)}><Icon name="close" /></button>
            </div>
            <div style={{ overflowY: 'auto', padding: '8px 16px 16px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 8, marginBottom: 8 }}>Sort</div>
              <div style={{ display: 'grid', gap: 0 }}>
                {['relevance', 'price: low to high', 'price: high to low', 'newest', 'rating', 'most reviewed'].map(s => (
                  <button key={s}
                    onClick={() => setSort(s)}
                    style={{
                      display: 'flex', alignItems: 'center', padding: '12px 4px',
                      borderBottom: '1px solid var(--line-2)',
                      fontSize: 14, fontWeight: sort === s ? 700 : 500,
                      color: sort === s ? 'var(--accent)' : 'var(--ink-1)',
                    }}
                  >
                    <span style={{ flex: 1, textAlign: 'left' }}>{s}</span>
                    {sort === s && <Icon name="check" size={16} stroke={2.5} />}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 20, marginBottom: 10 }}>Price range</div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1, height: 44, borderRadius: 10, background: 'var(--bg-2)', padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 13, color: 'var(--ink-3)' }}>min ₩0</div>
                <div style={{ flex: 1, height: 44, borderRadius: 10, background: 'var(--bg-2)', padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 13, color: 'var(--ink-3)' }}>max ₩2,000,000</div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 20, marginBottom: 10 }}>Brand</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['LUMENX', 'NORA', 'KIBI', 'PULSE', 'AVIAN', 'HALO', 'OKTA', 'ZENO'].map(b => (
                  <button key={b} className="chip line">{b}</button>
                ))}
              </div>
              <div style={{ height: 12 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, padding: 16, borderTop: '1px solid var(--line-2)' }}>
              <button className="btn btn-line" style={{ flex: 1 }} onClick={() => { setSort('relevance'); setOnlyDawn(false); }}>Reset</button>
              <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => setFilterOpen(false)}>Show results</button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

Object.assign(window, { Category, Search });
