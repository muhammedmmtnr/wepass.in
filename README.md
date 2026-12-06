# WePass — QR Queue Management

WePass is a full-stack queue management platform. One account can create and switch between multiple queues, and guests can join and track a queue from a mobile browser without an app.

## Core Features

- QR-based guest joining
- Live queue position and status
- Staff queue desk and manual entry
- Multiple queues under one account
- Queue switching in the dashboard
- Table or service-point assignment
- Fairness audit records
- Staff roles and permissions
- Analytics and QR management

## Development

```bash
npm install
npm run prisma:push
npm run seed
npm run dev
```

Open `http://localhost:3000`.

Set `DATABASE_URL` and `JWT_SECRET` in `.env.local`. Production deployments should use a persistent database.
