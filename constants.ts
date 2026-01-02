import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Kaos Oversize Esensial',
    description: 'Dibuat dari katun kelas berat untuk tampilan terstruktur. Esensi sehari-hari terbaik dengan branding minimalis khas kami.',
    price: 450000,
    category: 't-shirts',
    image: 'https://picsum.photos/id/1059/800/1000',
    images: ['https://picsum.photos/id/1059/800/1000', 'https://picsum.photos/id/1060/800/1000'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50,
    isNew: true
  },
  {
    id: '2',
    name: 'Tote Bag Kulit Noir',
    description: 'Tas tote luas dan terstruktur dari kulit vegan premium. Memiliki kompartemen laptop di dalam.',
    price: 1250000,
    category: 'bags',
    image: 'https://picsum.photos/id/1070/800/1000',
    images: ['https://picsum.photos/id/1070/800/1000', 'https://picsum.photos/id/1071/800/1000'],
    sizes: ['One Size'],
    stock: 15,
    isNew: true
  },
  {
    id: '3',
    name: 'Kaos Signature Oranye Bata',
    description: 'Warna oranye bata ikonik kami pada potongan kaos klasik. Sentuhan lembut dengan jahitan yang diperkuat.',
    price: 480000,
    category: 't-shirts',
    image: 'https://picsum.photos/id/1025/800/1000',
    images: ['https://picsum.photos/id/1025/800/1000', 'https://picsum.photos/id/1024/800/1000'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 30
  },
  {
    id: '4',
    name: 'Tas Selempang Urban',
    description: 'Tas selempang minimalis untuk penjelajah kota. Bahan tahan air dengan tata letak ritsleting yang aman.',
    price: 890000,
    category: 'bags',
    image: 'https://picsum.photos/id/1033/800/1000',
    images: ['https://picsum.photos/id/1033/800/1000', 'https://picsum.photos/id/1031/800/1000'],
    sizes: ['One Size'],
    stock: 25
  },
  {
    id: '5',
    name: 'Kaos Grafis Monokrom',
    description: 'Cetakan grafis abstrak di dasar hitam. Ekspresi artistik bertemu kenyamanan streetwear.',
    price: 520000,
    category: 't-shirts',
    image: 'https://picsum.photos/id/103/800/1000',
    images: ['https://picsum.photos/id/103/800/1000', 'https://picsum.photos/id/104/800/1000'],
    sizes: ['M', 'L', 'XL'],
    stock: 10
  },
  {
    id: '6',
    name: 'Tas Akhir Pekan Kanvas',
    description: 'Tas kanvas tahan lama cocok untuk liburan akhir pekan. Aksen oranye bata pada pegangan.',
    price: 1500000,
    category: 'bags',
    image: 'https://picsum.photos/id/1080/800/1000',
    images: ['https://picsum.photos/id/1080/800/1000'],
    sizes: ['One Size'],
    stock: 8
  }
];

export const FORMAT_CURRENCY = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};
