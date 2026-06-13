import React, { useEffect, useState } from 'react';
import { orderAPI } from '../services/api';
import { Link } from 'react-router-dom';
import { Calendar, CreditCard, MapPin, Package, ShoppingBag } from 'lucide-react';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderHistory = async () => {
      try {
        const response = await orderAPI.getHistory();
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching order history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderHistory();
  }, []);

  const getStatusClass = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'SHIPPED': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'DELIVERED': return 'bg-green-50 text-green-700 border-green-200';
      case 'CANCELLED': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex justify-center items-center h-[60vh]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center space-x-2">
        <Package className="h-7 w-7 text-blue-600" />
        <span>My Orders</span>
      </h1>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <div className="p-4 bg-gray-50 rounded-full text-gray-400">
            <ShoppingBag className="h-12 w-12" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No Orders Found</h3>
          <p className="text-gray-500 max-w-xs text-sm">
            You haven't placed any orders yet. Add items to your cart and check out to see them here!
          </p>
          <Link
            to="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-8 rounded-full shadow"
          >
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Header Box */}
              <div className="bg-gray-50 border-b border-gray-100 p-6 flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold">ORDER PLACED</span>
                    <span className="font-semibold text-gray-800 flex items-center mt-1">
                      <Calendar className="h-3.5 w-3.5 mr-1" />
                      {new Date(order.orderDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold">TOTAL AMOUNT</span>
                    <span className="font-extrabold text-blue-600 mt-1 block">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold">ORDER ID</span>
                    <span className="font-semibold text-gray-800 mt-1 block">#GH-{order.id}</span>
                  </div>
                </div>

                <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>

              {/* Items List */}
              <div className="p-6 divide-y divide-gray-100">
                {order.orderItems.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="h-16 w-16 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden flex items-center justify-center flex-shrink-0">
                        {item.productImageUrl ? (
                          <img src={item.productImageUrl} alt={item.productName} className="h-full object-contain" />
                        ) : (
                          <span className="text-[10px] text-gray-400">No Image</span>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{item.productName}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Footer / Shipment Info */}
              <div className="bg-gray-50/50 border-t border-gray-100 p-6 flex flex-col sm:flex-row justify-between text-xs text-gray-500 gap-4">
                <div className="flex items-start space-x-1.5">
                  <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-gray-700 block">Shipping Address</span>
                    <span className="mt-0.5 block">{order.shippingAddress}</span>
                  </div>
                </div>
                <div className="flex items-start space-x-1.5">
                  <CreditCard className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-gray-700 block">Payment Details</span>
                    <span className="mt-0.5 block">{order.paymentMethod}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
