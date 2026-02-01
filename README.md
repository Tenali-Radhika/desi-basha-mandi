# Desi Bhasha Mandi

A multilingual marketplace platform for Indian vendors, enabling fair trade through AI-powered translation, price discovery, and negotiation assistance.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Set up database:**
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

For detailed setup instructions, see [SETUP.md](./SETUP.md)

## 📋 Features

- ✅ **Multi-language Support** - Hindi, Bengali, Tamil, Telugu, and 7+ Indian languages
- ✅ **Phone-based Authentication** - OTP verification system
- ✅ **Real-time Translation** - Context-aware translation engine
- ✅ **Price Discovery** - Live market prices from mandis across India
- ✅ **AI Negotiation Assistant** - Smart counter-offer suggestions
- ✅ **User Profiles** - Complete user management system
- ✅ **Vendor Verification** - Vendor onboarding workflow
- ✅ **Guest Mode** - Limited access without registration

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Caching:** Redis
- **Styling:** Tailwind CSS
- **Testing:** Jest, React Testing Library, fast-check
- **PWA:** Workbox

## 📚 Documentation

- [Setup Guide](./SETUP.md) - Detailed setup instructions
- [Implementation Status](./IMPLEMENTATION_STATUS.md) - Current implementation status
- [Tasks](./.kiro/specs/desi-bhasha-mandi/tasks.md) - Complete task list

## 🧪 Development

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Testing
npm test

# Linting
npm run lint
```

## 📝 Environment Variables

See `env.example` for required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string (optional)
- `NEXTAUTH_SECRET` - Secret for session management
- `NEXTAUTH_URL` - Application URL

## 🤝 Contributing

This is a private project. For questions or issues, please contact the maintainers.

## 📄 License

Private - All rights reserved
