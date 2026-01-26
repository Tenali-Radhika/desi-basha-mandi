import { cookies } from 'next/headers';
import { prisma } from './db/prisma';
import { getRedisClient } from './db/redis';

export interface User {
  id: string;
  phoneNumber: string;
  name: string | null;
  email: string | null;
  isVerified: boolean;
  isVendor: boolean;
  language: string;
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('session_token')?.value;

    if (!token) {
      return null;
    }

    // Check Redis cache first
    const redis = await getRedisClient();
    const cachedSession = await redis.get(`session:${token}`);
    if (cachedSession) {
      const sessionData = JSON.parse(cachedSession);
      const user = await prisma.user.findUnique({
        where: { id: sessionData.userId },
      });
      return user ? mapUser(user) : null;
    }

    // Check database
    const session = await prisma.session.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!session || session.expiresAt < new Date()) {
      return null;
    }

    return mapUser(session.user);
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

function mapUser(user: any): User {
  return {
    id: user.id,
    phoneNumber: user.phoneNumber,
    name: user.name,
    email: user.email,
    isVerified: user.isVerified,
    isVendor: user.isVendor,
    language: user.language,
  };
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}
