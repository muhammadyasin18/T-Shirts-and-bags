import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ArrowLeft } from 'lucide-react';
import { MOCK_PRODUCTS, FORMAT_CURRENCY } from '../constants';
import { useCart } from '../services/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState(MOCK_PRODUCTS.find(p => p.id === id));
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState<string>('');

  const { addToCart } = useCart();

  useEffect(() => {
    const found = MOCK_PRODUCTS.find(p => p.id === id);
    setProduct(found);
    if (found) {
      setSelectedSize(found.sizes[0]);
      setMainImage(found.image);
      setQuantity(1);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return <div className="h-screen flex items-center justify-center">Produk tidak ditemukan.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const relatedProducts = MOCK_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Link to="/shop" className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-8">
        <ArrowLeft size={16} className="mr-2" /> Kembali ke Toko
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[4/5] bg-gray-100 overflow-hidden w-full">
            <img 
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setMainImage(img)}
                className={`aspect-[4/5] bg-gray-100 overflow-hidden border-2 transition-all ${mainImage === img ? 'border-brand-orange' : 'border-transparent hover:border-gray-300'}`}
              >
                <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-medium text-gray-900 mb-8">{FORMAT_CURRENCY(product.price)}</p>

          <div className="prose prose-sm text-gray-600 mb-8">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6">
            {/* Size Selector */}
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Pilih Ukuran</span>
                <button className="text-sm text-brand-orange hover:underline">Panduan Ukuran</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`
                      py-3 text-sm font-medium border transition-colors
                      ${selectedSize === size 
                        ? 'border-black bg-black text-white' 
                        : 'border-gray-200 text-gray-900 hover:border-gray-900'
                      }
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
               <span className="text-sm font-medium text-gray-900 block mb-2">Jumlah</span>
               <div className="flex items-center w-32 border border-gray-300">
                  <button 
                    className="p-3 hover:bg-gray-100" 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button 
                    className="p-3 hover:bg-gray-100" 
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-brand-orange text-white py-4 text-base font-bold uppercase tracking-widest hover:bg-black transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Tambah ke Keranjang
            </button>

            <div className="border-t border-gray-200 pt-6 mt-8 space-y-4 text-sm text-gray-500">
              <div className="flex">
                <span className="w-24 font-medium text-gray-900">Pengiriman</span>
                <span>Gratis ongkir untuk pesanan di atas Rp 1.000.000</span>
              </div>
              <div className="flex">
                <span className="w-24 font-medium text-gray-900">Pengembalian</span>
                <span>Kebijakan pengembalian 30 hari</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-gray-200 pt-16">
          <h2 className="text-2xl font-bold mb-8">Anda Mungkin Juga Suka</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
