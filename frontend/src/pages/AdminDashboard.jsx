import React, { useState, useEffect } from 'react';
import { productAPI, orderAPI } from '../services/api';
import { Plus, Edit2, Trash2, Box, ShoppingBag, Eye, Calendar, User, Truck, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'orders'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Product Form Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null means adding new product
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    stockQuantity: '',
    category: 'Smartphones',
  });
  const [formError, setFormError] = useState('');

  const categories = ['Smartphones', 'Laptops', 'Accessories'];

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'products') {
        const response = await productAPI.getAll();
        setProducts(response.data);
      } else {
        const response = await orderAPI.getAllAdmin();
        setOrders(response.data);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      description: '',
      price: '',
      imageUrl: '',
      stockQuantity: '',
      category: 'Smartphones',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      description: prod.description || '',
      price: prod.price.toString(),
      imageUrl: prod.imageUrl || '',
      stockQuantity: prod.stockQuantity.toString(),
      category: prod.category || 'Smartphones',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const { name, description, price, imageUrl, stockQuantity, category } = productForm;

    if (!name || !price || !stockQuantity) {
      setFormError('Please fill in name, price, and stock quantity');
      return;
    }

    const priceNum = parseFloat(price);
    const stockNum = parseInt(stockQuantity);

    if (isNaN(priceNum) || priceNum <= 0) {
      setFormError('Price must be a valid positive number');
      return;
    }

    if (isNaN(stockNum) || stockNum < 0) {
      setFormError('Stock quantity must be a non-negative integer');
      return;
    }

    const payload = {
      name,
      description,
      price: priceNum,
      imageUrl,
      stockQuantity: stockNum,
      category,
    };

    try {
      if (editingProduct) {
        await productAPI.update(editingProduct.id, payload);
      } else {
        await productAPI.create(payload);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  const handleOrderStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh] space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center space-x-2">
            <ShieldAlert className="h-8 w-8 text-orange-500" />
            <span>Admin Control Panel</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">Manage GadgetHaven's product catalog and shipping logistics</p>
        </div>

        {activeTab === 'products' && (
          <button
            onClick={handleOpenAddModal}
            className="flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Plus className="h-5 w-5" />
            <span>Add Product</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        <button
          onClick={() => { setActiveTab('products'); }}
          className={`pb-4 px-2 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'products'
              ? 'border-orange-600 text-orange-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Product Catalog ({products.length})
        </button>
        <button
          onClick={() => { setActiveTab('orders'); }}
          className={`pb-4 px-2 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'orders'
              ? 'border-orange-600 text-orange-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center h-[40vh]">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent"></div>
        </div>
      ) : activeTab === 'products' ? (
        /* PRODUCTS TAB */
        products.length === 0 ? (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-4">
            <Box className="h-12 w-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-900">Catalogue is Empty</h3>
            <p className="text-gray-500 text-sm">Create some tech gadgets to showcase here.</p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider border-b border-gray-100">
                    <th className="p-6">Product details</th>
                    <th className="p-6">Category</th>
                    <th className="p-6">Price</th>
                    <th className="p-6">Stock Level</th>
                    <th className="p-6 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-6 flex items-center space-x-4">
                        <div className="h-14 w-14 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center border border-gray-100 flex-shrink-0">
                          {prod.imageUrl ? (
                            <img src={prod.imageUrl} alt={prod.name} className="h-full object-contain" />
                          ) : (
                            <span className="text-[10px] text-gray-400">No Img</span>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 line-clamp-1">{prod.name}</h4>
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{prod.description}</p>
                        </div>
                      </td>
                      <td className="p-6">
                        <span className="text-xs font-semibold bg-gray-100 text-gray-800 px-2.5 py-1 rounded-full">
                          {prod.category}
                        </span>
                      </td>
                      <td className="p-6 font-extrabold text-gray-900">${prod.price}</td>
                      <td className="p-6">
                        <span className={`font-semibold ${
                          prod.stockQuantity > 10
                            ? 'text-green-600'
                            : prod.stockQuantity > 0
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}>
                          {prod.stockQuantity} items
                        </span>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center justify-center space-x-3">
                          <button
                            onClick={() => handleOpenEditModal(prod)}
                            className="p-2 text-gray-500 hover:text-orange-600 border border-transparent hover:bg-orange-50 hover:border-orange-100 rounded-lg transition-all"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="p-2 text-gray-500 hover:text-red-600 border border-transparent hover:bg-red-50 hover:border-red-100 rounded-lg transition-all"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        /* ORDERS TAB */
        orders.length === 0 ? (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-4">
            <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto" />
            <h3 className="text-lg font-bold text-gray-900">No Orders Registered</h3>
            <p className="text-gray-500 text-sm">Customers have not checked out any orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between"
              >
                {/* Order Meta Header */}
                <div className="bg-gray-50 border-b border-gray-100 p-6 flex flex-wrap justify-between items-center gap-4 text-xs sm:text-sm text-gray-500">
                  <div className="flex flex-wrap items-center gap-6">
                    <div>
                      <span className="text-[10px] text-gray-400 block font-bold uppercase">ORDER ID</span>
                      <span className="font-bold text-gray-800 mt-1 block">#GH-{order.id}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-bold uppercase">CUSTOMER EMAIL</span>
                      <span className="font-semibold text-gray-800 mt-1 block flex items-center">
                        <User className="h-3.5 w-3.5 mr-1 text-gray-400" />
                        {order.userEmail}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-bold uppercase">DATE</span>
                      <span className="font-semibold text-gray-800 mt-1 block flex items-center">
                        <Calendar className="h-3.5 w-3.5 mr-1 text-gray-400" />
                        {new Date(order.orderDate).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-bold uppercase">TOTAL SALE</span>
                      <span className="font-black text-orange-600 mt-1 block">${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Change Status:</span>
                    <select
                      value={order.status}
                      onChange={(e) => handleOrderStatusUpdate(order.id, e.target.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer ${
                        order.status === 'PENDING'
                          ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
                          : order.status === 'SHIPPED'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : order.status === 'DELIVERED'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                </div>

                {/* Items */}
                <div className="p-6 divide-y divide-gray-100">
                  {order.orderItems.map((item) => (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-12 w-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                          {item.productImageUrl ? (
                            <img src={item.productImageUrl} alt={item.productName} className="h-full object-contain" />
                          ) : (
                            <span className="text-[10px] text-gray-400">No Img</span>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-xs sm:text-sm">{item.productName}</h4>
                          <p className="text-[10px] text-gray-400 mt-0.5">Quantity: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-gray-800 text-xs sm:text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Address */}
                <div className="bg-gray-50/50 border-t border-gray-100 p-6 text-xs text-gray-500 flex items-start space-x-2">
                  <Truck className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <div>
                    <span className="font-bold text-gray-700 block">Shipping Logistical Target</span>
                    <span className="mt-0.5 block">{order.shippingAddress} (Phone: {order.phoneNumber})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* PRODUCT FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white border border-gray-200 rounded-3xl max-w-lg w-full p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">
                {editingProduct ? 'Edit Catalog Product' : 'Add Catalog Product'}
              </h3>
              <p className="text-gray-500 text-xs mt-1">Configure details for store display</p>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs flex items-center space-x-1">
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600 uppercase">Product Name *</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. iPhone 15 Pro"
                  value={productForm.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Price ($) *</label>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    required
                    placeholder="999.99"
                    value={productForm.price}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Stock Quantity *</label>
                  <input
                    name="stockQuantity"
                    type="number"
                    required
                    placeholder="50"
                    value={productForm.stockQuantity}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Category *</label>
                  <select
                    name="category"
                    value={productForm.category}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm font-semibold"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase">Product Image URL</label>
                  <input
                    name="imageUrl"
                    type="url"
                    placeholder="https://example.com/phone.jpg"
                    value={productForm.imageUrl}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600 uppercase">Description</label>
                <textarea
                  name="description"
                  placeholder="Describe key specs, screen sizes, processor capabilities..."
                  value={productForm.description}
                  onChange={handleFormChange}
                  rows="3"
                  className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm shadow-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-semibold rounded-full"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-full shadow"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
