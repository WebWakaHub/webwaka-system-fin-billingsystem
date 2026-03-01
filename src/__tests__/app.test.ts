/**
 * Unit tests for Billing System
 */

import request from 'supertest';
import { createApp } from '../app';

describe('Billing System API', () => {
  const app = createApp();

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('Subscriptions API', () => {
    it('should create a subscription', async () => {
      const response = await request(app)
        .post('/api/v1/subscriptions')
        .send({
          customerId: 'cust_123',
          planId: 'plan_enterprise',
          paymentMethodId: 'pm_123',
          mlasHierarchy: { level1: 'partner_1' }
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('status', 'active');
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/v1/subscriptions')
        .send({
          customerId: 'cust_123'
          // Missing planId and paymentMethodId
        })
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
    });

    it('should get a subscription', async () => {
      const response = await request(app)
        .get('/api/v1/subscriptions/sub_123')
        .expect(200);

      expect(response.body).toHaveProperty('id', 'sub_123');
      expect(response.body).toHaveProperty('status', 'active');
    });

    it('should list subscriptions', async () => {
      const response = await request(app)
        .get('/api/v1/subscriptions')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Billing API', () => {
    it('should process a payment', async () => {
      const response = await request(app)
        .post('/api/v1/billing/process-payment')
        .send({
          subscriptionId: 'sub_123',
          amount: 50000,
          currency: 'NGN',
          paymentMethodId: 'pm_123'
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('status', 'pending');
    });

    it('should validate payment fields', async () => {
      const response = await request(app)
        .post('/api/v1/billing/process-payment')
        .send({
          subscriptionId: 'sub_123'
          // Missing amount and currency
        })
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
    });

    it('should get an invoice', async () => {
      const response = await request(app)
        .get('/api/v1/billing/invoices/inv_123')
        .expect(200);

      expect(response.body).toHaveProperty('id', 'inv_123');
      expect(response.body).toHaveProperty('status', 'paid');
    });

    it('should list invoices', async () => {
      const response = await request(app)
        .get('/api/v1/billing/invoices')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should calculate revenue split', async () => {
      const response = await request(app)
        .post('/api/v1/billing/revenue-split')
        .send({
          amount: 10000,
          mlasHierarchy: {
            level1: 'partner_1',
            level2: 'tenant_1',
            level3: 'affiliate_1',
            level4: 'affiliate_2',
            level5: 'affiliate_3'
          }
        })
        .expect(200);

      expect(response.body).toHaveProperty('totalAmount', 10000);
      expect(response.body).toHaveProperty('platformAmount', 3000); // 30%
      expect(response.body).toHaveProperty('splits');
      expect(Array.isArray(response.body.splits)).toBe(true);
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/v1/unknown')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Not Found');
    });
  });
});
