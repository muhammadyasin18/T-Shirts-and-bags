import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        <div>
          <h1 className="text-4xl font-bold mb-6">Hubungi Kami</h1>
          <p className="text-gray-600 mb-12">
            Punya pertanyaan tentang pesanan Anda atau ingin berkolaborasi? Kami ingin mendengar dari Anda.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MapPin className="text-brand-orange mt-1" />
              <div>
                <h3 className="font-bold">Kantor Pusat</h3>
                <p className="text-gray-500">Jl. Fashion Raya No. 88<br/>Jakarta Selatan, 12190<br/>Indonesia</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Mail className="text-brand-orange mt-1" />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-gray-500">hello@genics.store</p>
                <p className="text-gray-500">support@genics.store</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="text-brand-orange mt-1" />
              <div>
                <h3 className="font-bold">Telepon</h3>
                <p className="text-gray-500">+62 21 5555 0123</p>
                <p className="text-gray-400 text-xs mt-1">Sen-Jum, 9:00 - 17:00 WIB</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
              <input type="text" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange rounded-none" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange rounded-none" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
              <select className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange rounded-none">
                <option>Pertanyaan Umum</option>
                <option>Bantuan Pesanan</option>
                <option>Grosir</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
              <textarea rows={4} className="w-full border-gray-300 p-3 focus:border-brand-orange focus:ring-brand-orange rounded-none" placeholder="Bagaimana kami bisa membantu?"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-orange text-white py-4 font-bold uppercase tracking-wider hover:bg-black transition-colors">
              Kirim Pesan
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
