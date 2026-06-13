import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { userAPI, orderAPI } from '../services/api';
import { Trash2, ShoppingBag, MapPin, Phone, AlertCircle, ShoppingCart } from 'lucide-react';

const Cart = () => {
  const { cart, loading, updateQuantity, removeItem, fetchCart, clearCartState } = useCart();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Pre-fill user profile shipping details
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await userAPI.getProfile();
        if (response.data.address) setShippingAddress(response.data.address);
        if (response.data.phone) setPhoneNumber(response.data.phone);
      } catch (err) {
        console.error('Error fetching profile for checkout auto-fill:', err);
      }
    };
    fetchUserProfile();
  }, []);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!shippingAddress || !phoneNumber) {
      setError('Please fill in shipping address and phone number');
      return;
    }
    setError('');
    setCheckoutLoading(true);

    try {
      const checkoutPayload = {
        shippingAddress,
        phoneNumber,
        paymentMethod: 'Cash on Delivery',
      };

      const response = await orderAPI.place(checkoutPayload);
      if (response.status === 201) {
        setOrderPlaced(true);
        clearCartState(); // Reset local context cart
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex justify-center items-center h-[60vh]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <ShoppingCart className="h-10 w-10 animate-bounce" />
        </div>
        <h2 className="text-3xl font-black text-gray-900">Order Placed Successfully!</h2>
        <p className="text-gray-500 max-w-md mx-auto text-sm">
          Thank you for shopping with GadgetHaven. Your order has been registered and is being processed.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/orders"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-full shadow"
          >
            View Order History
          </Link>
          <Link
            to="/products"
            className="bg-white border border-gray-300 text-gray-700 font-semibold py-2.5 px-6 rounded-full"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const items = cart?.cartItems || [];
  const subtotal = cart?.totalAmount || 0;
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center space-x-2">
        <ShoppingCart className="h-7 w-7 text-blue-600" />
        <span>Shopping Cart</span>
      </h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <div className="p-4 bg-gray-50 rounded-full text-gray-400">
            <ShoppingBag className="h-12 w-12" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Your Cart is Empty</h3>
          <p className="text-gray-500 max-w-xs text-sm">
            Looks like you haven't added any tech items yet. Head over to our catalog to get started.
          </p>
          <Link
            to="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-8 rounded-full shadow"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl shadow-sm gap-4"
              >
                {/* Image & Title */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <div className="h-20 w-20 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                    {item.productImageUrl ? (
                      <img src={item.productImageUrl} alt={item.productName} className="h-full object-contain" />
                    ) : (
                      <span className="text-[10px] text-gray-400">No Image</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 line-clamp-1 text-sm sm:text-base">{item.productName}</h3>
                    <p className="text-sm font-semibold text-blue-600 mt-1">${item.productPrice}</p>
                  </div>
                </div>

                {/* Controls & Total */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-0 pt-4 sm:pt-0">
                  {/* Quantity Handler */}
                  <div className="flex items-center border border-gray-300 rounded-full bg-white overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-xs font-semibold text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Total */}
                  <span className="font-extrabold text-gray-900 text-sm">
                    ${(item.productPrice * item.quantity).toFixed(2)}
                  </span>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 border border-transparent hover:bg-red-50 hover:border-red-100 rounded-lg transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout & Summary */}
          <div className="space-y-6">
            {/* Summary Box */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Order Summary</h2>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="font-semibold text-gray-900">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-gray-400">Add ${(500 - subtotal).toFixed(2)} more for FREE shipping</p>
                )}
              </div>

              <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-100 pt-3">
                <span>Total</span>
                <span className="text-lg text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Delivery Details Form */}
            <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Delivery Information</h2>
              
              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleCheckout} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Contact Phone *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm"
                    />
                    <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Shipping Address *</label>
                  <div className="relative">
                    <textarea
                      required
                      placeholder="Street, City, State, ZIP"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      rows="3"
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm shadow-sm"
                    />
                    <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="text-[10px] text-gray-400">
                  Note: Only Cash on Delivery is currently supported for testing.
                </div>

                <button
                  type="submit"
                  disabled={checkoutLoading}
                  className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-center text-sm"
                >
                  {checkoutLoading ? 'Processing Checkout...' : 'Place Order (COD)'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
