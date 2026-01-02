import React from 'react';
import { Instagram, Facebook, Twitter, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter">GENICS<span className="text-brand-orange">.</span></h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mendefinisikan ulang fashion modern dengan estetika minimalis dan aksen berani. Kebutuhan berkualitas untuk individu kontemporer.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-brand-orange text-sm tracking-wider uppercase">Belanja</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Terbaru</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kaos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aksesoris</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-brand-orange text-sm tracking-wider uppercase">Bantuan</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pengiriman & Pengembalian</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Panduan Ukuran</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hubungi Kami</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-brand-orange text-sm tracking-wider uppercase">Buletin</h4>
            <p className="text-gray-400 text-sm mb-4">Berlangganan untuk penawaran eksklusif dan rilis terbaru.</p>
            <div className="flex border-b border-gray-700 pb-2">
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="bg-transparent w-full text-white placeholder-gray-600 focus:outline-none text-sm"
              />
              <button className="text-brand-orange hover:text-white transition-colors">
                <Send size={18} />
              </button>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} GENICS Fashion. Hak cipta dilindungi undang-undang.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-400">Kebijakan Privasi</a>
            <a href="#" className="hover:text-gray-400">Syarat Layanan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
