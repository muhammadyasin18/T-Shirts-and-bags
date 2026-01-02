import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { FORMAT_CURRENCY } from '../constants';
import { useCart } from '../services/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    // Default to first size or one size for quick add
    addToCart(product, product.sizes[0], 1);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block relative">
      <div className="relative overflow-hidden bg-gray-100 aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            Baru
          </span>
        )}
        
        {/* Quick Add Button - Appears on Hover */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-orange hover:text-white"
          aria-label="Quick Add"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm text-gray-700 font-medium group-hover:text-brand-orange transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-gray-500 capitalize">{product.category}</p>
        </div>
        <p className="text-sm font-semibold text-gray-900">{FORMAT_CURRENCY(product.price)}</p>
      </div>
    </Link>
  );
};
