import { Router } from 'express';
import { AppError, Product, productsStore } from '../types/domain.types';

const router = Router();
let nextProductId = 104;

router.get('/', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  if (!category) return res.status(200).json(productsStore);
  const filtered = productsStore.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  res.status(200).json(filtered);
});

router.get('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const found = productsStore.find((p) => p.id === id);
  if (!found) return next(new AppError(404, `Product ${id} not found`));
  res.status(200).json(found);
});

router.post('/', (req, res, next) => {
  const { name, category, unitPrice } = req.body ?? {};
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof category !== 'string' ||
    !category.trim() ||
    typeof unitPrice !== 'number' ||
    unitPrice <= 0
  ) {
    return next(new AppError(400, 'name, category, and unitPrice (> 0) are required'));
  }
  const created: Product = {
    id: nextProductId++,
    name: name.trim(),
    category: category.trim(),
    unitPrice,
  };
  productsStore.push(created);
  res.status(201).json(created);
});

router.put('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const idx = productsStore.findIndex((p) => p.id === id);
  if (idx === -1) return next(new AppError(404, `Product ${id} not found`));

  const { name, category, unitPrice } = req.body ?? {};
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof category !== 'string' ||
    !category.trim() ||
    typeof unitPrice !== 'number' ||
    unitPrice <= 0
  ) {
    return next(new AppError(400, 'name, category, and unitPrice (> 0) are required'));
  }
  const updated: Product = { id, name: name.trim(), category: category.trim(), unitPrice };
  productsStore[idx] = updated;
  res.status(200).json(updated);
});

router.delete('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const idx = productsStore.findIndex((p) => p.id === id);
  if (idx === -1) return next(new AppError(404, `Product ${id} not found`));
  productsStore.splice(idx, 1);
  res.status(204).send();
});

export default router;