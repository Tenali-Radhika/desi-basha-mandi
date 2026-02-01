# Desi Bhasha Mandi - Setup Guide

This guide will help you set up and run the Desi Bhasha Mandi application locally.

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database
- Redis server (optional but recommended)
- Git

## Step 1: Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

## Step 2: Set Up Environment Variables

1. Copy the example environment file:
```bash
cp env.example .env.local
```

2. Edit `.env.local` and update the following variables:

```env
# Database - Update with your PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/desi_bhasha_mandi?schema=public"

# Redis - Update if your Redis is on a different host/port
REDIS_URL="redis://localhost:6379"

# NextAuth - Generate a random secret (you can use: openssl rand -base64 32)
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Google Translate API (for production translation)
GOOGLE_TRANSLATE_API_KEY=""

# Optional: OTP Service (Twilio, AWS SNS, etc.)
OTP_SERVICE_API_KEY=""
OTP_SERVICE_ID=""

# Environment
NODE_ENV="development"
```

## Step 3: Set Up PostgreSQL Database

### Option A: Using Docker (Recommended)

```bash
docker run --name desi-bhasha-postgres \
  -e POSTGRES_USER=user \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=desi_bhasha_mandi \
  -p 5432:5432 \
  -d postgres:15
```

### Option B: Local PostgreSQL Installation

1. Install PostgreSQL on your system
2. Create a database:
```sql
CREATE DATABASE desi_bhasha_mandi;
```

## Step 4: Set Up Redis (Optional but Recommended)

### Option A: Using Docker

```bash
docker run --name desi-bhasha-redis \
  -p 6379:6379 \
  -d redis:7-alpine
```

### Option B: Local Redis Installation

Install Redis on your system and ensure it's running on port 6379.

**Note:** The app will work without Redis, but caching features will be disabled.

## Step 5: Set Up Prisma Database

1. Generate Prisma Client:
```bash
npx prisma generate
```

2. Run database migrations:
```bash
npx prisma migrate dev
```

3. (Optional) Seed the database with sample data:
```bash
npx prisma db seed
```

## Step 6: Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Step 7: Verify Setup

1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. You should see the Desi Bhasha Mandi homepage
3. Try accessing:
   - `/login` - Authentication page
   - `/translate` - Translation page
   - `/prices` - Market prices page
   - `/negotiate` - Negotiation assistant

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running: `pg_isready` or check Docker container
- Check your `DATABASE_URL` in `.env.local`
- Ensure the database exists and credentials are correct

### Redis Connection Issues

- Verify Redis is running: `redis-cli ping` (should return PONG)
- Check your `REDIS_URL` in `.env.local`
- The app will work without Redis, but with limited caching

### Prisma Issues

- Run `npx prisma generate` if you see Prisma Client errors
- Run `npx prisma migrate dev` to apply database schema
- Check Prisma Studio: `npx prisma studio` to view database

### Port Already in Use

If port 3000 is already in use:
```bash
# Kill the process using port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
PORT=3001 npm run dev
```

### Module Not Found Errors

- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Run `npx prisma generate`

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Database Management

### Prisma Studio (Database GUI)

```bash
npx prisma studio
```

Opens a web interface at [http://localhost:5555](http://localhost:5555) to view and edit database records.

### Create a Migration

```bash
npx prisma migrate dev --name migration_name
```

### Reset Database

```bash
npx prisma migrate reset
```

**Warning:** This will delete all data!

## Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Build the application: `npm run build`
3. Start the production server: `npm start`
4. Ensure all environment variables are set correctly
5. Set up proper database and Redis connections
6. Configure OTP service for authentication
7. Set up Google Translate API for translations

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Redis Documentation](https://redis.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## Getting Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review error messages in the console
3. Check database and Redis connections
4. Verify all environment variables are set correctly
