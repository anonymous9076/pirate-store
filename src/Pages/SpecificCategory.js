import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useFrontendCategories } from '../hooks/useCategories';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ItemContainer from '../Components/ItemContainer';
import RatingStars from '../Components/RatingStars';
import { Loader } from '../Components/common/Loader';
import { FaFilter, FaSortAmountDown, FaTimes } from 'react-icons/fa';
import { Button } from '../Components/common/Button';

function SpecificCategory() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category') || 'ALL';
  const initialSearch = searchParams.get('search') || '';

  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('none');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { data: productsData, isLoading: productsLoading } = useProducts();
  const { data: categoriesData } = useFrontendCategories();

  const categories = categoriesData?.data || [];

  const filteredProducts = useMemo(() => {
    let result = [...(productsData?.data || [])];

    // Search filter
    if (initialSearch) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(initialSearch.toLowerCase()) ||
        p.description?.toLowerCase().includes(initialSearch.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== 'ALL') {
      result = result.filter(p => p.category?.slug === categoryFilter);
    }

    // Price filter
    result = result.filter(p => p.selling_price >= priceRange[0] && p.selling_price <= priceRange[1]);

    // Rating filter
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Sorting
    if (sortBy === 'lowest') result.sort((a, b) => a.selling_price - b.selling_price);
    if (sortBy === 'highest') result.sort((a, b) => b.selling_price - a.selling_price);
    if (sortBy === 'a-z') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'z-a') result.sort((a, b) => b.name.localeCompare(a.name));

    return result;
  }, [productsData?.data, categoryFilter, priceRange, minRating, sortBy, initialSearch]);

  const resetFilters = () => {
    setCategoryFilter('ALL');
    setPriceRange([0, 10000]);
    setMinRating(0);
    setSortBy('none');
    navigate('/sc');
  };

  if (productsLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                <button
                  onClick={resetFilters}
                  className="text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Category</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setCategoryFilter('ALL')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${categoryFilter === 'ALL' ? 'bg-primary-50 text-primary-700 font-bold' : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => setCategoryFilter(cat.slug)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${categoryFilter === cat.slug ? 'bg-primary-50 text-primary-700 font-bold' : 'text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Price Range</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Under $299', range: [0, 299] },
                    { label: '$299 - $499', range: [299, 499] },
                    { label: '$499 - $999', range: [499, 999] },
                    { label: 'Over $1000', range: [1000, 10000] },
                  ].map((range, idx) => (
                    <label key={idx} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="price-range"
                        className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                        onChange={() => setPriceRange(range.range)}
                        checked={priceRange[0] === range.range[0] && priceRange[1] === range.range[1]}
                      />
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Minimum Rating</h3>
                <div className="space-y-3">
                  {[4, 3, 2].map((r) => (
                    <label key={r} className="flex items-center space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                        onChange={() => setMinRating(r)}
                        checked={minRating === r}
                      />
                      <div className="flex items-center">
                        <RatingStars star={r} size="sm" />
                        <span className="ml-2 text-sm text-gray-600">& Up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <FaFilter className="w-5 h-5" />
                </button>
                <p className="text-sm text-gray-500 font-medium">
                  Showing <span className="text-gray-900 font-bold">{filteredProducts.length}</span> products
                  {initialSearch && <span> for "<span className="text-primary-600 italic">{initialSearch}</span>"</span>}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <FaSortAmountDown className="hidden sm:block w-4 h-4 text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-50 border-none text-sm font-semibold text-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 py-2 pl-3 pr-10 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <option value="none">Sort By: Featured</option>
                  <option value="lowest">Price: Low to High</option>
                  <option value="highest">Price: High to Low</option>
                  <option value="a-z">Name: A to Z</option>
                  <option value="z-a">Name: Z to A</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product._id} className="animate-fade-in">
                    <ItemContainer
                      name={product.name}
                      pic={product.image}
                      rating={product.rating}
                      dis={product.discount}
                      id={product._id}
                      price={product.selling_price}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <Button onClick={resetFilters}>Clear All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto animate-slide-left">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                  <FaTimes className="w-6 h-6" />
                </button>
              </div>

              {/* Category */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Category</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setCategoryFilter('ALL')}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${categoryFilter === 'ALL' ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    ALL
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => setCategoryFilter(cat.slug)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${categoryFilter === cat.slug ? 'bg-primary-600 text-white shadow-lg shadow-primary-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      {cat.name.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="mb-8 font-bold">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Under $299', range: [0, 299] },
                    { label: '$299 - $499', range: [299, 499] },
                    { label: '$499 - $999', range: [499, 999] },
                    { label: 'Over $1000', range: [1000, 10000] },
                  ].map((range, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPriceRange(range.range)}
                      className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${priceRange[0] === range.range[0] && priceRange[1] === range.range[1]
                        ? 'border-primary-600 bg-primary-50 text-primary-700'
                        : 'border-gray-100 text-gray-600'
                        }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex space-x-4">
                <Button className="flex-1" onClick={() => setIsFilterOpen(false)}>Apply</Button>
                <Button variant="outline" className="flex-1" onClick={resetFilters}>Reset</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default SpecificCategory;