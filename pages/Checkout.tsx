import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../services/CartContext';
import { FORMAT_CURRENCY } from '../constants';
import { CreditCard, Truck } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call to Midtrans/Xendit
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      alert("Pesanan berhasil dibuat! Mengarahkan ke konfirmasi.");
      navigate('/'); 
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-2xl font-bold">Keranjang Anda kosong</h1>
        <button onClick={() => navigate('/shop')} className="mt-4 text-brand-orange hover:underline">Ke Toko</button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <section>
              <h2 className="text-lg font-bold mb-4">Informasi Kontak</h2>
              <div className="grid grid-cols-1 gap-4">
                <input required type="email" placeholder="Alamat Email" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
                <input required type="text" placeholder="Nama Lengkap" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
                <input required type="tel" placeholder="Nomor Telepon" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4">Alamat Pengiriman</h2>
              <div className="grid grid-cols-1 gap-4">
                <input required type="text" placeholder="Alamat" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" placeholder="Kota" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
                  <input required type="text" placeholder="Kode Pos" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange" />
                </div>
                <select className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange">
                  <option>Indonesia</option>
                  <option>Singapore</option>
                  <option>Malaysia</option>
                </select>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4">Metode Pembayaran</h2>
              <div className="border border-gray-200 rounded-md p-4 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <CreditCard className="text-brand-orange" />
                    <span className="font-medium">Pembayaran Aman (Midtrans/Xendit)</span>
                </div>
                <div className="flex space-x-2">
                    <div className="h-6 w-10 bg-gray-300 rounded"></div>
                    <div className="h-6 w-10 bg-gray-300 rounded"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">Anda akan diarahkan ke gerbang pembayaran aman setelah melakukan pemesanan.</p>
            </section>

            <button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-black text-white py-4 font-bold uppercase tracking-wider hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Memproses...' : 'Buat Pesanan'}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-gray-50 p-6 rounded-lg sticky top-28">
            <h2 className="text-lg font-bold mb-6">Ringkasan Pesanan</h2>
            <ul className="space-y-4 mb-6 max-h-80 overflow-auto pr-2">
              {items.map((item) => (
                <li key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-start">
                   <div className="flex">
                     <img src={item.image} alt={item.name} className="w-16 h-20 object-cover mr-4" />
                     <div>
                       <h3 className="text-sm font-medium">{item.name}</h3>
                       <p className="text-xs text-gray-500">Ukuran: {item.selectedSize}</p>
                       <p className="text-xs text-gray-500">Jml: {item.quantity}</p>
                     </div>
                   </div>
                   <p className="text-sm font-medium">{FORMAT_CURRENCY(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 pt-4 space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{FORMAT_CURRENCY(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Pengiriman</span>
                <span>Gratis</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between font-bold text-lg text-black">
              <span>Total</span>
              <span>{FORMAT_CURRENCY(cartTotal)}</span>
            </div>
            
            <div className="mt-6 flex items-center justify-center text-xs text-gray-500">
                <Truck size={14} className="mr-2" />
                <span>Pengiriman standar gratis diterapkan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
