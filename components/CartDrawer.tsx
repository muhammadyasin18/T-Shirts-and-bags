import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../services/CartContext';
import { FORMAT_CURRENCY } from '../constants';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const { isOpen, toggleCart, items, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={toggleCart}></div>
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full transform transition-transform duration-300 ease-in-out">
          
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold">Keranjang Belanja</h2>
            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                   <X size={32} />
                </div>
                <p className="text-gray-500">Keranjang Anda saat ini kosong.</p>
                <button onClick={toggleCart} className="text-brand-orange font-medium hover:underline">
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={`${item.id}-${item.selectedSize}`} className="flex py-2">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name}</h3>
                          <p className="ml-4">{FORMAT_CURRENCY(item.price * item.quantity)}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.category} | Ukuran: {item.selectedSize}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button 
                            className="p-1 hover:bg-gray-100" 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 py-1 font-medium">{item.quantity}</span>
                          <button 
                            className="p-1 hover:bg-gray-100" 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.selectedSize)}
                          className="font-medium text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-6 bg-gray-50">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Subtotal</p>
                <p>{FORMAT_CURRENCY(cartTotal)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">Pengiriman dan pajak dihitung saat checkout.</p>
              <div className="space-y-3">
                <Link
                  to="/checkout"
                  onClick={toggleCart}
                  className="flex items-center justify-center rounded-none border border-transparent bg-brand-orange px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-black transition-colors duration-300 w-full"
                >
                  Checkout
                </Link>
                <button
                  onClick={toggleCart}
                  className="flex items-center justify-center rounded-none border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors duration-300 w-full"
                >
                  Lanjut Belanja
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
