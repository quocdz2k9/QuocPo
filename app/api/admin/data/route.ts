import { prisma } from "@/lib/prisma";
import { NextResponse } from 'next/server';

export async function GET() {
  const [logs, codes, events] = await Promise.all([
    prisma.usageLog.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.giftCode.findMany(),
    prisma.event.findMany()
  ]);
  return NextResponse.json({ logs, codes, events });
}

