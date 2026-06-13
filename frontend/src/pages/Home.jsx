import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { ArrowRight, Laptop, Smartphone, Headphones, Star } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll();
        // Take first 4 products as featured
        setFeaturedProducts(response.data.slice(0, 4));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    { name: 'Smartphones', icon: Smartphone, color: 'bg-blue-100 text-blue-600' },
    { name: 'Laptops', icon: Laptop, color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Accessories', icon: Headphones, color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-gray-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
              Exclusive Developer Portfolio Showcase
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-none">
              The Next Gen <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Tech Store</span> Is Here.
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
              Discover cutting-edge gadgets, laptops, smartphones, and accessories curated for tech enthusiasts. Fast checkout, secure payments.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white font-medium hover:bg-blue-700 px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <span>Shop Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-medium px-6 py-3.5 rounded-full shadow-sm transition-all"
              >
                Sign Up Now
              </Link>
            </div>
          </div>

          <div className="flex-1 relative max-w-md lg:max-w-none">
            <div className="absolute inset-0 bg-blue-300 rounded-full blur-3xl opacity-20 transform translate-x-12 translate-y-12"></div>
            <div className="relative rounded-2xl bg-white border border-gray-100 p-8 shadow-2xl flex flex-col justify-between h-[350px]">
              <div>
                <span className="text-sm font-semibold text-blue-600 uppercase">New Arrival</span>
                <h3 className="text-2xl font-bold mt-2 text-gray-900">Premium Wireless Headphones</h3>
                <p className="text-gray-500 text-sm mt-1">Active noise cancellation, 40H battery life, HIFI sound.</p>
              </div>
              <div className="flex items-center justify-between mt-6 border-t border-gray-100 pt-6">
                <div>
                  <span className="text-xs text-gray-400">Price</span>
                  <p className="text-3xl font-extrabold text-blue-600">$199.99</p>
                </div>
                <Link
                  to="/products"
                  className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold py-3 px-6 rounded-full transition-all"
                >
                  Buy Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-gray-900">Browse Categories</h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm">Filter our collection by device category to find exactly what you need.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="flex flex-col items-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all duration-300 text-center group"
            >
              <div className={`p-4 rounded-full ${cat.color} group-hover:scale-110 transition-transform duration-200 mb-4`}>
                <cat.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">Trending Products</h2>
            <p className="text-gray-500 text-sm">Explore our top selling products from all categories.</p>
          </div>
          <Link to="/products" className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center space-x-1">
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4 animate-pulse">
                <div className="h-48 w-full bg-gray-100 rounded-xl"></div>
                <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
                <div className="h-4 w-1/2 bg-gray-100 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                to={`/products/${prod.id}`}
                className="bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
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
                  <span className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded">{prod.category}</span>
                  <h3 className="font-bold text-gray-900 mt-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{prod.name}</h3>
                  <div className="flex items-center space-x-1 mt-1 text-yellow-400">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-xs text-gray-400 ml-1">(5.0)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                  <span className="text-lg font-extrabold text-gray-900">${prod.price}</span>
                  <span className="text-xs font-medium text-gray-500">
                    {prod.stockQuantity > 0 ? `${prod.stockQuantity} in stock` : 'Out of Stock'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
