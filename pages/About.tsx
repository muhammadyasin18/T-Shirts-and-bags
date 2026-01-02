import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Cerita Kami</h1>
        <p className="text-xl text-gray-500">Mendefinisikan ulang hal esensial.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
          <img src="https://picsum.photos/id/445/800/600" alt="Studio" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-6">Misi</h2>
          <div className="prose text-gray-600 space-y-4">
            <p>
              Didirikan pada tahun 2024, GENICS muncul dari pengamatan sederhana: fashion menjadi terlalu berisik, terlalu berantakan, dan terlalu cepat. Kami ingin memperlambat segalanya.
            </p>
            <p>
              Misi kami adalah menciptakan lemari pakaian pokok abadi yang berbicara banyak melalui kesunyian. Kami fokus pada dua hal: kecocokan yang sempurna dan bahan premium.
            </p>
            <p>
              Aksen khas <span className="text-brand-orange font-bold">oranye bata</span> mewakili percikan kreatif dalam setiap minimalis. Itu adalah detail yang membedakan Anda tanpa berteriak meminta perhatian.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-12">Nilai Kami</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="p-6 border border-gray-800 hover:border-brand-orange transition-colors duration-300">
                    <h3 className="text-xl font-bold mb-4 text-brand-orange">Kualitas</h3>
                    <p className="text-gray-400">Kami mencari kain yang tahan lama. Fast fashion bukan permainan kami; umur panjang adalah kuncinya.</p>
                </div>
                <div className="p-6 border border-gray-800 hover:border-brand-orange transition-colors duration-300">
                    <h3 className="text-xl font-bold mb-4 text-brand-orange">Minimalisme</h3>
                    <p className="text-gray-400">Menghilangkan yang tidak perlu untuk fokus pada apa yang benar-benar penting: gaya dan kenyamanan.</p>
                </div>
                <div className="p-6 border border-gray-800 hover:border-brand-orange transition-colors duration-300">
                    <h3 className="text-xl font-bold mb-4 text-brand-orange">Integritas</h3>
                    <p className="text-gray-400">Harga transparan dan proses manufaktur etis dari awal hingga akhir.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
