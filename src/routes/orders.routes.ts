import { Router } from 'express';
import {
  AppError,
  customersStore,
  ordersStore,
  OrderSummary,
  productsStore,
} from '../types/domain.types';

const router = Router();
let nextOrderId = 1;

router.get('/', (_req, res) => {
  res.status(200).json(ordersStore);
});

router.post('/', (req, res, next) => {
  const { customerId, productId, quantity } = req.body ?? {};
  if (
    typeof customerId !== 'number' ||
    typeof productId !== 'number' ||
    typeof quantity !== 'number' ||
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    return next(new AppError(400, 'customerId, productId, and quantity (>= 1) are required'));
  }

  const customer = customersStore.find((c) => c.id === customerId);
  if (!customer) return next(new AppError(404, `Customer ${customerId} not found`));

  const product = productsStore.find((p) => p.id === productId);
  if (!product) return next(new AppError(404, `Product ${productId} not found`));

  const summary: OrderSummary = {
    orderId: nextOrderId++,
    customerName: customer.fullName,
    productName: product.name,
    unitPrice: product.unitPrice,
    quantity,
    totalPrice: product.unitPrice * quantity,
  };
  ordersStore.push(summary);
  res.status(201).json(summary);
});

export default router;