# webwaka-system-fin-billingsystem

**Layer:** System (Complete Standalone Application)
**Domain:** Finance
**Purpose:** Complete billing system with API endpoints, webhooks, and business logic orchestration

## Overview

This is the System layer for the WebWaka billing system. It is a complete, standalone application that orchestrates the entire billing lifecycle. It builds upon all lower layers (Organ → Tissue → Cell → Organelle) to provide a production-ready billing platform with REST API endpoints, webhook handlers, and comprehensive business logic.

## Architecture

### API Endpoints

#### Subscriptions
- `POST /api/v1/subscriptions` - Create subscription
- `GET /api/v1/subscriptions/:id` - Get subscription details
- `PUT /api/v1/subscriptions/:id` - Update subscription
- `DELETE /api/v1/subscriptions/:id` - Cancel subscription
- `GET /api/v1/subscriptions` - List subscriptions (paginated)

#### Billing
- `POST /api/v1/billing/process-payment` - Process payment
- `GET /api/v1/billing/invoices/:id` - Get invoice
- `GET /api/v1/billing/invoices` - List invoices (paginated)
- `POST /api/v1/billing/revenue-split` - Calculate revenue split

#### Webhooks
- `POST /api/v1/webhooks/paystack` - Paystack webhook handler
- `POST /api/v1/webhooks/flutterwave` - Flutterwave webhook handler

### Core Components

1. **BillingService**
   - Orchestrates payment processing
   - Handles subscription lifecycle
   - Manages revenue splits

2. **WebhookHandler**
   - Processes payment provider webhooks
   - Updates transaction status
   - Triggers notifications

3. **APIServer**
   - Express.js REST API
   - Request validation and error handling
   - Authentication and authorization

## Installation

```bash
npm install
npm run build
npm start
```

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/webwaka_billing

# Payment Providers
PAYSTACK_SECRET_KEY=sk_...
FLUTTERWAVE_SECRET_KEY=sk_...

# API
PORT=3000
NODE_ENV=production

# EventBridge
EVENTBRIDGE_ENDPOINT=http://eventbridge:8000

# Logging
LOG_LEVEL=info
```

## API Usage

### Create Subscription

```bash
curl -X POST http://localhost:3000/api/v1/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "customerId": "cust_123",
    "planId": "plan_enterprise",
    "paymentMethodId": "pm_123",
    "mlasHierarchy": {
      "level1": "partner_1",
      "level2": "tenant_1"
    }
  }'
```

### Process Payment

```bash
curl -X POST http://localhost:3000/api/v1/billing/process-payment \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "subscriptionId": "sub_123",
    "amount": 50000,
    "currency": "NGN"
  }'
```

## Testing

```bash
npm test
npm run test:coverage
```

## Deployment

### Docker

```bash
docker build -t webwakahub/system-fin-billingsystem:latest .
docker run -p 3000:3000 webwakahub/system-fin-billingsystem:latest
```

### Kubernetes

```bash
kubectl apply -f k8s/
```

## Governance Compliance

- ✓ Doctrine 1: Build Once, Use Infinitely (complete billing system)
- ✓ Doctrine 4: Offline First (inherits offline capabilities)
- ✓ Biological Dependency Law: Composes all lower layers
- ✓ PCAM-01 Compliance: Complete system composition

## Dependencies

- `@webwaka/organ-fin-billing` (Strict biological dependency)
- `@webwaka/tissue-fin-subscription` (Peer dependency)
- `@webwaka/cell-fin-transaction` (Peer dependency)
- `@webwaka/organelle-fin-gateway` (Peer dependency)
- Express.js 4.18+
- TypeScript 5.3+
- PostgreSQL 14+

## Maintainers

- webwakaagent6 (Finance Architect)

## License

MIT
