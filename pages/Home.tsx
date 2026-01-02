import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC = () => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 3);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/1059/1920/1080" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto">
          <span className="text-brand-orange font-bold tracking-widest uppercase mb-4 animate-fade-in-up">Koleksi Baru</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up delay-100">
            ELEGANSI<br />MINIMALIS
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto animate-fade-in-up delay-200">
            Temukan kebutuhan musim baru kami. Dikurasi untuk individu modern yang menghargai kesederhanaan dan kualitas.
          </p>
          <Link 
            to="/shop" 
            className="group bg-brand-orange text-white px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 animate-fade-in-up delay-300"
          >
            Belanja Sekarang
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Rilis Unggulan</h2>
            <p className="text-gray-500">Tambahan terbaru untuk koleksi kami.</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center text-sm font-medium hover:text-brand-orange transition-colors">
            Lihat Semua <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <Link to="/shop" className="inline-flex items-center text-sm font-medium hover:text-brand-orange transition-colors">
            Lihat Semua <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Brand Story Snippet */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-6">Dirancang untuk yang <span className="text-brand-orange">Berani</span>.</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  GENICS lahir dari keinginan untuk menghilangkan kebisingan. Kami percaya pada pakaian yang memberdayakan daripada mengalihkan perhatian.
                </p>
                <p>
                  Warna khas oranye bata kami bukan sekadar warna; ini adalah pernyataan kehangatan, energi, dan kreativitas di tengah latar belakang monokrom kehidupan modern.
                </p>
              </div>
              <Link to="/about" className="inline-block mt-8 border-b-2 border-black pb-1 font-bold hover:text-brand-orange hover:border-brand-orange transition-colors">
                Baca Cerita Kami
              </Link>
            </div>
            <div className="order-1 md:order-2 relative">
               <div className="aspect-square bg-gray-200 overflow-hidden">
                 <img src="https://picsum.photos/id/103/800/800" alt="Brand vibe" className="w-full h-full object-cover" />
               </div>
               <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-orange -z-10 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery / Social Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">@GENICS_OFFICIAL</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-square bg-gray-100 overflow-hidden group">
            <img src="https://picsum.photos/id/338/600/600" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
          <div className="aspect-square bg-gray-100 overflow-hidden group">
            <img src="https://picsum.photos/id/334/600/600" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
          <div className="aspect-square bg-gray-100 overflow-hidden group">
            <img src="https://picsum.photos/id/331/600/600" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
          <div className="aspect-square bg-gray-100 overflow-hidden group">
            <img src="https://picsum.photos/id/325/600/600" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
          </div>
        </div>
      </section>
    </div>
  );
};
