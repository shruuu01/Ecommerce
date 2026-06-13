import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  ShoppingCart, 
  User, 
  LogOut, 
  Menu, 
  X, 
  ShieldAlert, 
  Clock, 
  ShoppingBag 
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinkClass = "text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md";
  const mobileLinkClass = "block text-gray-700 hover:text-blue-600 hover:bg-gray-50 font-medium px-3 py-2 rounded-md transition-colors";

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Main Title */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tight text-blue-600">
              <ShoppingBag className="h-7 w-7" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">GadgetHaven</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/products" className={navLinkClass}>Catalog</Link>

            {isAuthenticated ? (
              <>
                {/* Admin Specific Links */}
                {isAdmin ? (
                  <Link to="/admin" className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 bg-orange-50 px-3 py-1.5 rounded-full font-medium transition-colors">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Admin Panel</span>
                  </Link>
                ) : (
                  /* Customer Specific Links */
                  <>
                    <Link to="/orders" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-md transition-colors">
                      <Clock className="h-4 w-4" />
                      <span>Orders</span>
                    </Link>
                    <Link to="/profile" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-md transition-colors">
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                    {/* Cart Icon with badge count */}
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
                      <ShoppingCart className="h-6 w-6" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                          {cartCount}
                        </span>
                      )}
                    </Link>
                  </>
                )}
                
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 ml-4 text-gray-500 hover:text-red-600 font-medium px-3 py-2 rounded-md transition-colors border border-transparent hover:border-red-100 hover:bg-red-50/50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              /* Guest Links */
              <div className="flex items-center space-x-3 ml-4">
                <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2 transition-colors">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white font-medium hover:bg-blue-700 px-4 py-2 rounded-full shadow-sm hover:shadow transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            {isAuthenticated && !isAdmin && (
              <Link to="/cart" className="relative p-2 mr-2 text-gray-600 hover:text-blue-600">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-2 pt-2 pb-3 space-y-1 shadow-inner">
          <Link to="/products" className={mobileLinkClass} onClick={() => setIsOpen(false)}>Catalog</Link>

          {isAuthenticated ? (
            <>
              {isAdmin ? (
                <Link to="/admin" className="block text-orange-600 hover:text-orange-700 bg-orange-50 font-medium px-3 py-2 rounded-md" onClick={() => setIsOpen(false)}>
                  Admin Panel
                </Link>
              ) : (
                <>
                  <Link to="/orders" className={mobileLinkClass} onClick={() => setIsOpen(false)}>Order History</Link>
                  <Link to="/profile" className={mobileLinkClass} onClick={() => setIsOpen(false)}>My Profile</Link>
                  <Link to="/cart" className={mobileLinkClass} onClick={() => setIsOpen(false)}>Shopping Cart ({cartCount})</Link>
                </>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center space-x-1 text-red-600 hover:bg-red-50 font-medium px-3 py-2 rounded-md transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="pt-4 pb-2 border-t border-gray-100 flex flex-col space-y-2 px-3">
              <Link
                to="/login"
                className="w-full text-center border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 px-4 py-2 rounded-full transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="w-full text-center bg-blue-600 text-white font-medium hover:bg-blue-700 px-4 py-2 rounded-full shadow transition-all"
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
