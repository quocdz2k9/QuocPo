import { prisma } from "@/lib/prisma";
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { type, action, data } = await req.json(); // Thêm 'action' để phân biệt thêm/xóa/sửa
  
  try {
    if (type === "CODE") {
      if (action === "DELETE") await prisma.giftCode.delete({ where: { id: data.id } });
      else await prisma.giftCode.create({ data: { code: data.code } });
    } 
    else if (type === "EVENT") {
      if (action === "DELETE") await prisma.event.delete({ where: { id: data.id } });
      else if (action === "EDIT") await prisma.event.update({ where: { id: data.id }, data: { name: data.name, url: data.url } });
      else await prisma.event.create({ data: { name: data.name, url: data.url } });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

