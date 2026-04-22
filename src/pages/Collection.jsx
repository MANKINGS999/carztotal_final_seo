import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, X, ChevronDown, Layers, Tag } from 'lucide-react';
import SEOHead from '../components/SEOHead';

/* ─── brand keywords per category (mined from the spreadsheet descriptions) ─── */
const BRAND_MAP = {
  Interior: ['Autofoam', 'Gsport', 'UV Sport', 'Raco', 'Autofeat'],
  Audio: ['Blaupunkt', 'Pioneer', 'Audison', 'Harman Kardon', 'Infinity', 'Sansui', 'Primus'],
  Lights: ['Aozoom', 'MYTVS', 'Blaupunkt', 'Sansui'],
  Exterior: ['Garware', 'Llumar', '3M', 'Solarshield', 'Nightskin', 'Clearpro', 'Plati', 'Neo', 'Onyx', 'OEM'],
  Performance: ['70Mai', 'QUBO', 'Blaupunkt', 'Sansui'],
};

/* ─── category icons (emoji) ─── */
const CAT_ICONS = {
  All: '🏎️',
  Interior: '🪑',
  Audio: '🔊',
  Lights: '💡',
  Exterior: '🛡️',
  Performance: '⚡',
};

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
    window.scrollTo(0, 0);
  }, []);

  /* ── Derived: unique categories ── */
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(products.map((p) => p.Category).filter(Boolean))];
    return cats;
  }, [products]);

  /* ── Derived: brands available for selected category ── */
  const availableBrands = useMemo(() => {
    if (activeCategory === 'All') {
      // collect all brands from all categories
      const all = new Set();
      Object.values(BRAND_MAP).forEach((arr) => arr.forEach((b) => all.add(b)));
      return ['All', ...Array.from(all).sort()];
    }
    const mapped = BRAND_MAP[activeCategory] || [];
    return ['All', ...mapped];
  }, [activeCategory]);

  /* ── Reset brand when category changes ── */
  useEffect(() => {
    setActiveBrand('All');
  }, [activeCategory]);

  /* ── Filtered + sorted products ── */
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (activeCategory !== 'All') {
      list = list.filter((p) => p.Category === activeCategory);
    }

    // Brand filter – match against Description text
    if (activeBrand !== 'All') {
      list = list.filter((p) => {
        const desc = (p.Description || '').toLowerCase();
        const name = (p['Product Name'] || '').toLowerCase();
        const brand = activeBrand.toLowerCase();
        return desc.includes(brand) || name.includes(brand);
      });
    }

    // Sorting
    if (sortBy === 'name-asc') {
      list.sort((a, b) => (a['Product Name'] || '').localeCompare(b['Product Name'] || ''));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => (b['Product Name'] || '').localeCompare(a['Product Name'] || ''));
    } else if (sortBy === 'category') {
      list.sort((a, b) => (a.Category || '').localeCompare(b.Category || ''));
    }

    return list;
  }, [products, activeCategory, activeBrand, sortBy]);

  /* ── Category product counts ── */
  const categoryCounts = useMemo(() => {
    const counts = { All: products.length };
    products.forEach((p) => {
      if (p.Category) {
        counts[p.Category] = (counts[p.Category] || 0) + 1;
      }
    });
    return counts;
  }, [products]);

  return (
    <div className="bg-black min-h-screen pt-24 pb-20 relative overflow-hidden selection:bg-neon selection:text-white">
      <SEOHead
        title="Car Modification Products & Accessories in Pune | CARZTOTAL Collection"
        description="Browse CARZTOTAL's full collection of premium car modification products in Pune — car audio systems, LED lighting, PPF, alloy wheels, seat covers, dashcams, window films & more. Filter by category or brand."
        canonical="https://carztotal.com/collection"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Car Modification Products & Accessories — CARZTOTAL Pune",
          "url": "https://carztotal.com/collection",
          "description": "Full catalog of premium car modification products available at CARZTOTAL, Bavdhan Pune. Includes car audio, LED upgrades, PPF, alloy wheels, seat covers, dashcams, and window films."
        }}
      />
      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] -left-[10%] w-[500px] h-[500px] bg-neon/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[600px] h-[600px] bg-electric/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ─── HERO HEADER ─── */}
        <div className="text-center mb-12 pt-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block"
          >
            <span className="px-4 py-1.5 rounded-full border border-neon/40 bg-neon/10 text-neon font-bold text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              Premium Catalogue
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 uppercase"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-electric">Collection</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg font-medium"
          >
            Explore our curated selection of premium automotive upgrades, performance parts, and luxury accessories.
          </motion.p>
        </div>

        {/* ─── CATEGORY TABS (Horizontal scrollable) ─── */}
        {!loading && categories.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Layers size={16} className="text-neon" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Categories</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-2 border ${
                    activeCategory === cat
                      ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                      : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="text-base">{CAT_ICONS[cat] || '📦'}</span>
                  {cat}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    activeCategory === cat ? 'bg-black/10 text-black/60' : 'bg-white/10 text-gray-500'
                  }`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ─── FILTERS & SORT BAR ─── */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-10 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4"
          >
            {/* Brand filter button (toggle dropdown) */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                  showFilters || activeBrand !== 'All'
                    ? 'bg-neon/10 text-neon border-neon/30'
                    : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'
                }`}
              >
                <Tag size={14} />
                Brand Filter
                <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              {/* Active filter badge */}
              {activeBrand !== 'All' && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon/20 text-neon text-xs font-bold border border-neon/30"
                >
                  {activeBrand}
                  <button onClick={() => setActiveBrand('All')} className="ml-1 hover:scale-125 transition-transform">
                    <X size={12} />
                  </button>
                </motion.span>
              )}
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white/5 border border-white/10 text-gray-300 text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-neon/50 cursor-pointer appearance-none font-semibold"
                style={{ paddingRight: '2rem' }}
              >
                <option value="default">Default Order</option>
                <option value="name-asc">Name: A → Z</option>
                <option value="name-desc">Name: Z → A</option>
                <option value="category">Group by Category</option>
              </select>
            </div>
          </motion.div>
        )}

        {/* ─── BRAND DROPDOWN PANEL ─── */}
        <AnimatePresence>
          {showFilters && !loading && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Tag size={14} className="text-electric" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">
                    {activeCategory === 'All' ? 'All Brands' : `Brands in ${activeCategory}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {availableBrands.map((brand) => (
                    <motion.button
                      key={brand}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setActiveBrand(brand);
                        if (brand !== 'All') setShowFilters(false);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 border ${
                        activeBrand === brand
                          ? 'bg-electric/10 text-electric border-electric/30 shadow-[0_0_15px_rgba(0,204,255,0.15)]'
                          : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-gray-200'
                      }`}
                    >
                      {brand}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── RESULTS COUNT ─── */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mb-8"
          >
            <p className="text-sm text-gray-500 font-medium">
              Showing <span className="text-white font-bold">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
              {activeCategory !== 'All' && (
                <span> in <span className="text-neon">{activeCategory}</span></span>
              )}
              {activeBrand !== 'All' && (
                <span> by <span className="text-electric">{activeBrand}</span></span>
              )}
            </p>
          </motion.div>
        )}

        {/* ─── PRODUCT GRID ─── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse rounded-3xl h-[480px] bg-white/5" />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product['Product Name'] + product.Category}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.03, type: 'spring', stiffness: 200 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ─── EMPTY STATE ─── */}
        {!loading && filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-2xl font-black text-white mb-3 uppercase">No Products Found</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              We couldn't find any products matching your current filters. Try adjusting your selection.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setActiveBrand('All');
                setSortBy('default');
              }}
              className="px-6 py-3 rounded-full bg-neon/10 text-neon border border-neon/30 font-bold text-sm uppercase tracking-widest hover:bg-neon hover:text-white transition-all"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Collection;
