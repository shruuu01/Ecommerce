import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Star, ShieldCheck, Truck, RotateCcw, AlertTriangle } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getById(id);
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setAdding(true);
    setAlert(null);
    try {
      const result = await addToCart(product.id, quantity);
      if (result.success) {
        setAlert({ type: 'success', message: 'Item successfully added to your cart!' });
      } else {
        setAlert({ type: 'error', message: result.message });
      }
    } catch (error) {
      setAlert({ type: 'error', message: 'An unexpected error occurred.' });
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex justify-center items-center h-[60vh]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Product Not Found</h2>
        <Link to="/products" className="text-blue-600 hover:underline">Back to Catalogue</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Back Link */}
      <Link to="/products" className="text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">
        &larr; Back to Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
        {/* Product Image */}
        <div className="h-[400px] w-full bg-gray-50 rounded-2xl p-6 flex items-center justify-center overflow-hidden border border-gray-100">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="h-full object-contain max-h-[350px] hover:scale-105 transition-transform duration-300" />
          ) : (
            <span className="text-gray-400">No Image Available</span>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center space-x-1 text-yellow-400">
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <Star className="h-5 w-5 fill-current" />
              <span className="text-gray-500 text-sm font-medium ml-2">5.0 (12 Reviews)</span>
            </div>

            <p className="text-3xl font-black text-blue-600">${product.price}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Action Box */}
          <div className="border-t border-gray-100 pt-6 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">Stock Status</span>
              <span className={`text-sm font-bold ${
                product.stockQuantity > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {product.stockQuantity > 0 ? `${product.stockQuantity} items available` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity Selector */}
            {product.stockQuantity > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">Quantity</span>
                <div className="flex items-center border border-gray-300 rounded-full bg-white shadow-sm overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 text-sm font-semibold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Alert Message */}
            {alert && (
              <div className={`p-4 rounded-xl text-sm flex items-center space-x-2 ${
                alert.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {alert.type !== 'success' && <AlertTriangle className="h-4 w-4 flex-shrink-0" />}
                <span>{alert.message}</span>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stockQuantity <= 0 || adding}
              className={`w-full py-4 px-6 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-200 text-center text-white ${
                product.stockQuantity > 0
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {adding ? 'Adding...' : product.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 border border-gray-200 rounded-3xl p-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">Free Express Shipping</h4>
            <p className="text-xs text-gray-500">On all orders above $500</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <RotateCcw className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">30-Day Free Returns</h4>
            <p className="text-xs text-gray-500">100% money back guarantee</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">1-Year Brand Warranty</h4>
            <p className="text-xs text-gray-500">Guaranteed authentic products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
