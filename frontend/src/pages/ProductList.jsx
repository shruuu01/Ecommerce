import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { Search, SlidersHorizontal, PackageOpen, Star } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const activeCategory = searchParams.get('category') || '';

  const categories = ['All', 'Smartphones', 'Laptops', 'Accessories'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const querySearch = searchParams.get('search') || '';
        const queryCategory = searchParams.get('category') || '';
        const response = await productAPI.getAll(querySearch, queryCategory === 'All' ? '' : queryCategory);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = {};
    if (searchTerm) params.search = searchTerm;
    if (activeCategory) params.category = activeCategory;
    setSearchParams(params);
  };

  const handleCategoryClick = (category) => {
    const params = {};
    if (searchTerm) params.search = searchTerm;
    if (category && category !== 'All') params.category = category;
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[70vh]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Store Catalogue</h1>
          <p className="text-gray-500 text-sm mt-1">Browse our handpicked tech deals</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex max-w-md w-full relative">
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm"
          />
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-gray-400" />
        </form>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <SlidersHorizontal className="h-4 w-4 text-gray-500 mr-2 flex-shrink-0" />
        {categories.map((cat) => {
          const isActive = (cat === 'All' && !activeCategory) || activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors shadow-sm ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4 animate-pulse">
              <div className="h-48 w-full bg-gray-100 rounded-xl"></div>
              <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
              <div className="h-4 w-1/2 bg-gray-100 rounded"></div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <Link
              key={prod.id}
              to={`/products/${prod.id}`}
              className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 w-full overflow-hidden rounded-xl bg-gray-50 relative mb-4">
                  {prod.imageUrl ? (
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-300 text-xs">No Image</div>
                  )}
                </div>
                <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                  {prod.category}
                </span>
                <h3 className="font-bold text-gray-900 mt-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {prod.name}
                </h3>
                <div className="flex items-center space-x-1 mt-1 text-yellow-400">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="text-[10px] text-gray-400 ml-1">(5.0)</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-lg font-extrabold text-gray-900">${prod.price}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                  prod.stockQuantity > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {prod.stockQuantity > 0 ? `${prod.stockQuantity} Left` : 'Out of Stock'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="p-4 bg-gray-100 rounded-full text-gray-400">
            <PackageOpen className="h-12 w-12" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No Products Found</h3>
          <p className="text-gray-500 max-w-sm text-sm">
            We couldn't find any products matching your search criteria. Try adjusting your query or category filters.
          </p>
          <button
            onClick={() => setSearchParams({})}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-6 rounded-full shadow"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
