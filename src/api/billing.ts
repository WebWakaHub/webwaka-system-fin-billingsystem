/**
 * Billing API Routes
 */

import { Router, Request, Response } from 'express';

const router = Router();

/**
 * POST /api/v1/billing/process-payment
 * Process a payment
 */
router.post('/process-payment', (req: Request, res: Response) => {
  const { subscriptionId, amount, currency, paymentMethodId } = req.body;

  // Validation
  if (!subscriptionId || !amount || !currency) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing required fields: subscriptionId, amount, currency'
    });
  }

  // Mock implementation
  const transaction = {
    id: `tx_${Date.now()}`,
    subscriptionId,
    amount,
    currency,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  res.status(201).json(transaction);
});

/**
 * GET /api/v1/billing/invoices/:id
 * Get invoice details
 */
router.get('/invoices/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  // Mock implementation
  const invoice = {
    id,
    subscriptionId: 'sub_123',
    amount: 50000,
    currency: 'NGN',
    status: 'paid',
    issuedAt: new Date().toISOString(),
    dueAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
  };

  res.json(invoice);
});

/**
 * GET /api/v1/billing/invoices
 * List invoices
 */
router.get('/invoices', (req: Request, res: Response) => {
  const { page = 1, limit = 20, status } = req.query;

  // Mock implementation
  const invoices = [
    {
      id: 'inv_1',
      subscriptionId: 'sub_123',
      amount: 50000,
      currency: 'NGN',
      status: 'paid'
    },
    {
      id: 'inv_2',
      subscriptionId: 'sub_124',
      amount: 30000,
      currency: 'NGN',
      status: 'pending'
    }
  ];

  res.json({
    data: invoices,
    pagination: {
      page: parseInt(page as string),
      limit: parseInt(limit as string),
      total: 2
    }
  });
});

/**
 * POST /api/v1/billing/revenue-split
 * Calculate revenue split
 */
router.post('/revenue-split', (req: Request, res: Response) => {
  const { amount, mlasHierarchy } = req.body;

  // Validation
  if (!amount || !mlasHierarchy) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing required fields: amount, mlasHierarchy'
    });
  }

  // Mock implementation: 5-level split
  const splits = [
    { level: 1, accountId: mlasHierarchy.level1, percentage: 20, amount: amount * 0.20 },
    { level: 2, accountId: mlasHierarchy.level2, percentage: 20, amount: amount * 0.20 },
    { level: 3, accountId: mlasHierarchy.level3, percentage: 15, amount: amount * 0.15 },
    { level: 4, accountId: mlasHierarchy.level4, percentage: 10, amount: amount * 0.10 },
    { level: 5, accountId: mlasHierarchy.level5, percentage: 5, amount: amount * 0.05 }
  ];

  const platformAmount = amount * 0.30; // Platform keeps 30%

  res.json({
    totalAmount: amount,
    platformAmount,
    splits: splits.filter(s => s.accountId)
  });
});

export default router;
