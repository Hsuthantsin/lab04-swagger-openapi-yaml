export interface CustomerInput {
  fullName: string;
  email: string;
  phone?: string;
}

export interface Customer extends CustomerInput {
  id: number;
}

export interface ProductInput {
  name: string;
  category: string;
  unitPrice: number;
}

export interface Product extends ProductInput {
  id: number;
}

export interface OrderInput {
  customerId: number;
  productId: number;
  quantity: number;
}

export interface OrderSummary {
  orderId: number;
  customerName: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export class AppError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const customersStore: Customer[] = [
  // cspell:ignore Somsak
  { id: 1, fullName: 'Somsak Chai', email: 'somsak@example.com', phone: '0812345678' },
  { id: 2, fullName: 'Ploy N.', email: 'ploy@example.com' },
];

export const productsStore: Product[] = [
  { id: 101, name: 'Mechanical Keyboard', category: 'Peripherals', unitPrice: 1800 },
  { id: 102, name: 'Wireless Mouse', category: 'Peripherals', unitPrice: 950 },
  { id: 103, name: 'USB-C Hub', category: 'Accessories', unitPrice: 1200 },
];

export const ordersStore: OrderSummary[] = [];