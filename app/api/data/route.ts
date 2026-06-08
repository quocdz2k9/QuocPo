import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const codes = await prisma.giftCode.findMany();
    const events = await prisma.event.findMany();
    
    return Response.json({ 
      giftCodes: codes.map(c => c.code), 
      events: events 
    });
  } catch (error) {
    console.error("API Data Error:", error);
    return Response.json({ giftCodes: [], events: [] }, { status: 500 });
  }
}

