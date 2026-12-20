import { Router } from 'express';
import { AppError, Customer, customersStore } from '../types/domain.types';

const router = Router();
let nextCustomerId = 3;

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.get('/', (_req, res) => {
  res.status(200).json(customersStore);
});

router.post('/', (req, res, next) => {
  const { fullName, email, phone } = req.body ?? {};
  if (typeof fullName !== 'string' || fullName.trim().length < 2 || !isValidEmail(email)) {
    return next(new AppError(400, 'fullName (>= 2 chars) and valid email are required'));
  }
  const created: Customer = {
    id: nextCustomerId++,
    fullName: fullName.trim(),
    email: email.trim(),
    ...(typeof phone === 'string' ? { phone } : {}),
  };
  customersStore.push(created);
  res.status(201).json(created);
});

router.put('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const idx = customersStore.findIndex((c) => c.id === id);
  if (idx === -1) return next(new AppError(404, `Customer ${id} not found`));

  const { fullName, email, phone } = req.body ?? {};
  if (typeof fullName !== 'string' || fullName.trim().length < 2 || !isValidEmail(email)) {
    return next(new AppError(400, 'fullName (>= 2 chars) and valid email are required'));
  }

  const updated: Customer = {
    id,
    fullName: fullName.trim(),
    email: email.trim(),
    ...(typeof phone === 'string' ? { phone } : {}),
  };
  customersStore[idx] = updated;
  res.status(200).json(updated);
});

router.delete('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const idx = customersStore.findIndex((c) => c.id === id);
  if (idx === -1) return next(new AppError(404, `Customer ${id} not found`));
  customersStore.splice(idx, 1);
  res.status(204).send();
});

export default router;