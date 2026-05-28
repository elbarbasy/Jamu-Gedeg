export interface TasteProfile {
  bitterness: 'low' | 'medium' | 'high';
  sourness: 'low' | 'medium' | 'high';
  sweetness: 'low' | 'medium' | 'high';
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Segar' | 'Hangat' | 'Tradisional' | 'Creamy' | 'Botol';
  description: string;
  ingredients: string[];
  tasteProfile: TasteProfile;
  temperatureOptions: ('cold' | 'warm' | 'bottle')[];
  priceCup: number;
  priceBottle: number;
  isAvailable: boolean;
  tags: string[];
  avoidIf: string[];
  customOptions: ('less-sugar' | 'no-lemon' | 'extra-ginger')[];
  image: string;
  color: string;
}

export interface QuizOption {
  value: string;
  title: string;
  desc: string;
  img: string;
}

export interface QuizQuestion {
  id: number;
  title: string;
  desc: string;
  options: QuizOption[];
}

export interface CartItem {
  id: string; // unique item instance ID
  menuId: string;
  menuName: string;
  quantity: number;
  format: 'cup' | 'bottle';
  temperature: 'cold' | 'warm';
  customizations: ('less-sugar' | 'no-lemon' | 'extra-ginger')[];
  notes: string;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  status: 'Baru' | 'Diproses' | 'Siap' | 'Selesai' | 'Batal';
  items: CartItem[];
  subtotal: number;
  createdAt: string;
  paidAt?: string | null;
  completedAt?: string | null;
  paymentMethod: 'cash' | 'qris';
}
