/**
 * Webhook API Routes
 */

import { Router, Request, Response } from 'express';
import crypto from 'crypto';

const router = Router();

/**
 * POST /api/v1/webhooks/paystack
 * Handle Paystack webhook
 */
router.post('/paystack', (req: Request, res: Response) => {
  const signature = req.headers['x-paystack-signature'] as string;
  const body = JSON.stringify(req.body);

  // Verify signature
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY || '')
    .update(body)
    .digest('hex');

  if (hash !== signature) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  const { event, data } = req.body;

  console.log(`[Paystack Webhook] Event: ${event}`, data);

  // Handle different events
  switch (event) {
    case 'charge.success':
      // Update transaction status
      console.log(`Payment successful: ${data.reference}`);
      break;
    case 'charge.failed':
      // Handle failed payment
      console.log(`Payment failed: ${data.reference}`);
      break;
    default:
      console.log(`Unknown event: ${event}`);
  }

  res.json({ status: 'ok' });
});

/**
 * POST /api/v1/webhooks/flutterwave
 * Handle Flutterwave webhook
 */
router.post('/flutterwave', (req: Request, res: Response) => {
  const signature = req.headers['verif-hash'] as string;
  const body = JSON.stringify(req.body);

  // Verify signature
  const hash = crypto
    .createHmac('sha256', process.env.FLUTTERWAVE_SECRET_KEY || '')
    .update(body)
    .digest('hex');

  if (hash !== signature) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  const { event, data } = req.body;

  console.log(`[Flutterwave Webhook] Event: ${event}`, data);

  // Handle different events
  switch (event) {
    case 'charge.completed':
      // Update transaction status
      console.log(`Payment completed: ${data.flw_ref}`);
      break;
    case 'charge.failed':
      // Handle failed payment
      console.log(`Payment failed: ${data.flw_ref}`);
      break;
    default:
      console.log(`Unknown event: ${event}`);
  }

  res.json({ status: 'ok' });
});

export default router;
