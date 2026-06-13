import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-white">
              <ShoppingBag className="h-6 w-6 text-blue-500" />
              <span>GadgetHaven</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-sm">
              Your one-stop destination for premium tech gadgets, laptops, smartphones, and accessories. Built with love using React and Spring Boot.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-blue-400 transition-colors">All Products</Link>
              </li>
              <li>
                <Link to="/products?category=Smartphones" className="hover:text-blue-400 transition-colors">Smartphones</Link>
              </li>
              <li>
                <Link to="/products?category=Laptops" className="hover:text-blue-400 transition-colors">Laptops</Link>
              </li>
              <li>
                <Link to="/products?category=Accessories" className="hover:text-blue-400 transition-colors">Accessories</Link>
              </li>
            </ul>
          </div>

          {/* Portfolio Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Portfolio Project</h3>
            <p className="text-gray-400 text-xs leading-relaxed mb-2">
              This full-stack application demonstrates REST APIs, JWT authentication, state management, and responsive CSS grids.
            </p>
            <span className="inline-block bg-blue-900/40 text-blue-400 border border-blue-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
              Developer Portfolio Piece
            </span>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} GadgetHaven. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Developed by a Full Stack Software Engineer.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
