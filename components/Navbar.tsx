import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../services/CartContext';

export const Navbar: React.FC = () => {
  const { toggleCart, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-brand-orange" : "text-black hover:text-brand-orange";

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-200/90 backdrop-blur-md z-40 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-black p-2">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start">
            <Link to="/" className="text-2xl font-bold tracking-tighter">
              GENICS<span className="text-brand-orange">.</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-12 items-center">
            <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/')}`}>BERANDA</Link>
            <Link to="/shop" className={`text-sm font-medium transition-colors ${isActive('/shop')}`}>TOKO</Link>
            <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about')}`}>TENTANG</Link>
            <Link to="/contact" className={`text-sm font-medium transition-colors ${isActive('/contact')}`}>KONTAK</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleCart} 
              className="p-2 text-black hover:text-brand-orange transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-brand-orange rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-200 border-b border-gray-300 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-brand-orange">BERANDA</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-brand-orange">TOKO</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-brand-orange">TENTANG</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-brand-orange">KONTAK</Link>
          </div>
        </div>
      )}
    </nav>
  );
};
