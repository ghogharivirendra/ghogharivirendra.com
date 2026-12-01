import { useState } from 'react';
import {
  Database,
  Gem,
  Heart,
  Layers,
  Lock,
  Shield,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';

function LuxuryJewelryPreview() {
  const [filter, setFilter] = useState('All');
  const [wishlistIds, setWishlistIds] = useState(['solitaire']);
  const [cartCount, setCartCount] = useState(1);

  const items = [
    { id: 'solitaire', name: '18K Champagne Solitaire', category: 'Jewellery', cut: 'Bridal Collection' },
    { id: 'diamond', name: 'Round Brilliant Diamond', category: 'Diamonds', cut: 'Certified Loose Stone' },
    { id: 'emerald', name: 'Royal Cushion Gemstone', category: 'Gemstones', cut: 'Natural Emerald Cut' },
  ];

  const visibleItems = filter === 'All' ? items : items.filter((i) => i.category === filter);

  const toggleWish = (id) => {
    setWishlistIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#0D0C0B] text-[#F7F3EA] overflow-hidden shadow-xl">
      {/* Luxury Storefront Top Bar */}
      <div className="flex items-center justify-between border-b border-[#D4AF37]/20 bg-[#141210] px-4 py-3">
        <div className="flex items-center gap-2">
          <Gem className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F7F3EA]">
            Atelier Fine Jewellery
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#D4AF37]">
          <span className="inline-flex items-center gap-1 font-mono">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            {wishlistIds.length}
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            {cartCount}
          </span>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 bg-[#11100E]">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Jewellery', 'Diamonds', 'Gemstones'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
                filter === tab
                  ? 'bg-[#D4AF37] text-[#0D0C0B] font-semibold'
                  : 'bg-white/5 text-[#C9C1B2] hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]/80">
          Luxury Storefront UI
        </span>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4">
        {visibleItems.map((item) => {
          const wished = wishlistIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="group/card rounded-xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#1A1714] to-[#12100E] p-3 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div>
                {/* Bespoke Luxury Facet Illustration */}
                <div className="aspect-[4/3] rounded-lg bg-[#0A0908] border border-[#D4AF37]/15 flex items-center justify-center relative overflow-hidden mb-3">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.16),transparent_68%)]" />
                  <svg
                    viewBox="0 0 64 64"
                    className="h-12 w-12 text-[#D4AF37] transition-transform duration-500 group-hover/card:scale-110"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 16H46L54 27L32 50L10 27L18 16Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 27H54M18 16L25 27L32 50L39 27L46 16M25 27L32 16L39 27"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeOpacity="0.65"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <button
                    type="button"
                    onClick={() => toggleWish(item.id)}
                    aria-label={`Toggle wishlist for ${item.name}`}
                    className="absolute top-2 right-2 rounded-full bg-black/50 p-1.5 text-[#D4AF37] hover:bg-black/80"
                  >
                    <Heart className={`h-3.5 w-3.5 ${wished ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]">
                  {item.category}
                </span>
                <h5 className="mt-0.5 font-display text-xs font-semibold text-[#FAF7F0] leading-snug">
                  {item.name}
                </h5>
                <p className="mt-0.5 text-[11px] text-[#A8A092]">{item.cut}</p>
              </div>

              <button
                type="button"
                onClick={() => setCartCount((c) => c + 1)}
                className="mt-3 w-full rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 py-1.5 font-mono text-[11px] text-[#E7C873] hover:bg-[#D4AF37] hover:text-[#0D0C0B] transition-colors"
              >
                Add to Bag
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EnterpriseManagementPreview() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [catFilter, setCatFilter] = useState('All');

  const rows = [
    { sku: 'JWL-101', name: 'Solitaire Ring Set', cat: 'Jewellery', stock: 'In Stock' },
    { sku: 'DMD-204', name: 'Round Cut Parcel', cat: 'Diamond', stock: 'In Stock' },
    { sku: 'GEM-308', name: 'Emerald Lot #04', cat: 'Gemstone', stock: 'Low Stock' },
  ];
  const filteredRows = catFilter === 'All' ? rows : rows.filter((r) => r.cat === catFilter);

  return (
    <div className="rounded-2xl border border-[#C9A24D]/30 bg-[#14171A] text-slate-100 overflow-hidden shadow-xl">
      {/* Enterprise Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0E1012] px-4 py-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
          <span className="font-display text-xs font-semibold tracking-wide text-white">
            Aviratinfo · Inventory &amp; RBAC Suite
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#C9A24D]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#E3C276]">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Laravel Auth
        </span>
      </div>

      {/* Structural Pill Strip */}
      <div className="grid grid-cols-3 gap-2 border-b border-white/10 bg-[#181C20] px-4 py-2.5 font-mono text-[11px]">
        <div className="rounded-md bg-white/5 px-2.5 py-1.5">
          <span className="block text-[10px] text-slate-400">Module</span>
          <span className="text-[#E3C276] font-semibold">Inventory CRUD</span>
        </div>
        <div className="rounded-md bg-white/5 px-2.5 py-1.5">
          <span className="block text-[10px] text-slate-400">Security</span>
          <span className="text-emerald-400 font-semibold">Role Guard</span>
        </div>
        <div className="rounded-md bg-white/5 px-2.5 py-1.5">
          <span className="block text-[10px] text-slate-400">Engine</span>
          <span className="text-white font-semibold">Laravel + MySQL</span>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="flex items-center gap-1 border-b border-white/10 px-3 py-2 bg-[#14171A] overflow-x-auto">
        {[
          { id: 'inventory', label: 'Inventory Table', icon: Gem },
          { id: 'rbac', label: 'Role Access', icon: Shield },
          { id: 'schema', label: 'MySQL Schema', icon: Database },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#C9A24D]/20 text-[#E3C276] border border-[#C9A24D]/40'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="h-3 w-3" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dashboard Body */}
      <div className="p-4 min-h-[205px] bg-white text-slate-900 dark:bg-[#161A1E] dark:text-slate-100">
        {activeTab === 'inventory' ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                Category:
              </span>
              <div className="flex flex-wrap gap-1">
                {['All', 'Jewellery', 'Diamond', 'Gemstone'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatFilter(cat)}
                    className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                      catFilter === cat
                        ? 'bg-[#C9A24D] text-[#111315] font-semibold'
                        : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-white/10">
              <table className="w-full text-left font-mono text-[11px]">
                <thead className="bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-2.5 py-2">SKU</th>
                    <th className="px-2.5 py-2">Product</th>
                    <th className="px-2.5 py-2">Category</th>
                    <th className="px-2.5 py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                  {filteredRows.map((r) => (
                    <tr key={r.sku}>
                      <td className="px-2.5 py-2 text-[#9A7524] dark:text-[#E3C276] font-medium">
                        {r.sku}
                      </td>
                      <td className="px-2.5 py-2">{r.name}</td>
                      <td className="px-2.5 py-2">{r.cat}</td>
                      <td className="px-2.5 py-2">{r.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {activeTab === 'rbac' ? (
          <div className="space-y-2.5 font-mono text-[11px]">
            <p className="text-slate-500 dark:text-slate-400">
              Middleware permission matrix across authenticated roles:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { role: 'Admin', perm: 'Full Product, Category & Stock CRUD + Role Control' },
                { role: 'Manager', perm: 'Product & Category CRUD + Stock Approvals' },
                { role: 'Staff', perm: 'Catalog Read & Authorized Stock Updates' },
              ].map((item) => (
                <div
                  key={item.role}
                  className="rounded-lg border border-slate-200 dark:border-white/10 p-2.5 bg-slate-50 dark:bg-white/5"
                >
                  <div className="font-semibold text-[#9A7524] dark:text-[#E3C276]">
                    {item.role}
                  </div>
                  <p className="mt-1 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.perm}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'schema' ? (
          <div className="space-y-2 font-mono text-[11px]">
            <p className="text-slate-500 dark:text-slate-400">
              Normalized MySQL tables powering stock integrity:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { tbl: 'categories', cols: 'id, name, slug' },
                { tbl: 'products', cols: 'id, category_id, sku, type' },
                { tbl: 'stock_logs', cols: 'id, product_id, qty, user_id' },
              ].map((t) => (
                <div
                  key={t.tbl}
                  className="rounded-lg border border-slate-200 dark:border-white/10 p-2.5 bg-slate-50 dark:bg-white/5"
                >
                  <div className="font-semibold text-emerald-700 dark:text-emerald-400">{t.tbl}</div>
                  <div className="mt-1 text-[10px] text-slate-600 dark:text-slate-300">{t.cols}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function FashionEditorialPreview() {
  const [collection, setCollection] = useState('Women');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Beige');
  const [bagCount, setBagCount] = useState(0);

  const products =
    collection === 'Women'
      ? [
          { title: 'Tailored Linen Blazer', tag: 'Outerwear' },
          { title: 'Structured Midi Trench', tag: 'Seasonal Edit' },
        ]
      : [
          { title: 'Relaxed Cotton Overshirt', tag: 'Essentials' },
          { title: 'Pleated Wool Trouser', tag: 'Tailoring' },
        ];

  return (
    <div className="rounded-2xl border border-stone-300 dark:border-white/15 bg-[#FAF8F4] text-[#141413] overflow-hidden shadow-xl">
      {/* Editorial Top Bar */}
      <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3">
        <span className="font-display text-xs uppercase tracking-[0.22em] font-bold text-[#141413]">
          Apparel Studio · Shopify
        </span>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#96BF48]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4B6B14]">
            Shopify Storefront
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#141413]">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            {bagCount}
          </span>
        </div>
      </div>

      {/* Gender / Category Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-[#F2EDE4] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {['Women', 'Men'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCollection(cat)}
              className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                collection === cat
                  ? 'bg-[#141413] text-[#FAF8F4] font-semibold'
                  : 'bg-white/70 text-[#4B4943] hover:bg-white'
              }`}
            >
              {cat}&apos;s Collection
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#5C584F]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          <span>Size &amp; Color Variants</span>
        </div>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4">
        {products.map((p, idx) => (
          <div
            key={p.title}
            className="group/item rounded-xl border border-stone-200 bg-white p-3.5 flex flex-col justify-between transition-all hover:border-[#141413]/40"
          >
            <div>
              {/* Minimalist Fashion Editorial Graphic */}
              <div className="aspect-[16/10] rounded-lg bg-[#EDE7DC] flex items-center justify-center relative overflow-hidden mb-3">
                <div className="absolute inset-0 bg-gradient-to-tr from-stone-300/40 via-transparent to-white/40" />
                <svg
                  viewBox="0 0 80 60"
                  className="h-14 w-16 text-[#141413]/75 transition-transform duration-500 group-hover/item:scale-110"
                  fill="none"
                  aria-hidden="true"
                >
                  {idx === 0 ? (
                    <path
                      d="M24 12L33 9C36 13 44 13 47 9L56 12L64 24L55 29L51 22V50H29V22L25 29L16 24L24 12Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M27 10H53L56 26L50 50H42L40 31L38 50H30L24 26L27 10Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                {collection} · {p.tag}
              </span>
              <h5 className="mt-0.5 font-display text-sm font-semibold text-[#141413]">
                {p.title}
              </h5>
            </div>

            <div className="mt-3 pt-2.5 border-t border-stone-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {['S', 'M', 'L'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`h-5 w-5 rounded font-mono text-[10px] ${
                        selectedSize === sz
                          ? 'bg-[#141413] text-white'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  {[
                    { name: 'Beige', cls: 'bg-[#D6CAB8]' },
                    { name: 'Black', cls: 'bg-[#141413]' },
                    { name: 'Ivory', cls: 'bg-[#F5F2EB] border border-stone-300' },
                  ].map((sw) => (
                    <button
                      key={sw.name}
                      type="button"
                      aria-label={`Select color ${sw.name}`}
                      onClick={() => setSelectedColor(sw.name)}
                      className={`h-3.5 w-3.5 rounded-full ${sw.cls} ${
                        selectedColor === sw.name ? 'ring-2 ring-[#141413] ring-offset-1' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBagCount((c) => c + 1)}
                className="w-full rounded-md bg-[#141413] py-1.5 font-mono text-[11px] font-medium text-[#FAF8F4] hover:opacity-90 transition-opacity"
              >
                Add ({selectedSize} · {selectedColor})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectPreviewMockup({ project }) {
  if (project.screenshotUrl) {
    return (
      <div className="group/img relative overflow-hidden rounded-2xl border border-slate-900/15 dark:border-white/10 bg-graphite-900 shadow-lg">
        <img
          src={project.screenshotUrl}
          alt={project.screenshotAlt}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-500 group-hover/img:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Interactive Storefront / System Preview
        </span>
        <span className="rounded-full border border-slate-900/15 dark:border-white/15 bg-white/70 dark:bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
          Interactive Mockup
        </span>
      </div>

      {project.themeVariant === 'luxury' ? <LuxuryJewelryPreview /> : null}
      {project.themeVariant === 'enterprise' ? <EnterpriseManagementPreview /> : null}
      {project.themeVariant === 'editorial' ? <FashionEditorialPreview /> : null}
    </div>
  );
}
