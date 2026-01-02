export type Category = 'all' | 't-shirts' | 'bags';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 't-shirts' | 'bags';
  image: string;
  images: string[];
  sizes: string[];
  stock: number;
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: CartItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipped';
  createdAt: string;
}
