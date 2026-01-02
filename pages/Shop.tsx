import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Category } from '../types';

export const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS];

    if (activeCategory !== 'all') {
      products = products.filter(p => p.category === activeCategory);
    }

    if (sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else {
      // Default to Newest (simulated by ID or isNew flag priority)
      products.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return products;
  }, [activeCategory, sortBy]);

  return (
    <div className="pt-24 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-bold mb-2">Belanja Semua</h1>
          <p className="text-gray-500">{filteredProducts.length} barang</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Kategori:</span>
            <select 
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value as Category)}
              className="border-gray-300 border rounded-none py-2 pl-3 pr-8 text-sm focus:border-brand-orange focus:ring-0"
            >
              <option value="all">Semua Produk</option>
              <option value="t-shirts">Kaos</option>
              <option value="bags">Tas</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Urutkan:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border-gray-300 border rounded-none py-2 pl-3 pr-8 text-sm focus:border-brand-orange focus:ring-0"
            >
              <option value="newest">Terbaru</option>
              <option value="price-asc">Harga: Rendah ke Tinggi</option>
              <option value="price-desc">Harga: Tinggi ke Rendah</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-24">
          <p className="text-xl text-gray-500">Tidak ada produk ditemukan dalam kategori ini.</p>
          <button 
            onClick={() => setActiveCategory('all')} 
            className="mt-4 text-brand-orange font-bold hover:underline"
          >
            Hapus Filter
          </button>
        </div>
      )}
    </div>
  );
};
