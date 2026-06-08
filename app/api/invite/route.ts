import { NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const invite_code = searchParams.get('invite_code');
  const quantity = searchParams.get('quantity');
  
  if (!invite_code || !quantity) {
    return NextResponse.json({ status: "Lỗi", details: ["Thiếu thông tin mời"] }, { status: 400 });
  }

  const WORKER_URL = "https://silent-meadow-0e66.khosharecodevn.workers.dev/";
  
  try {
    const response = await fetch(`${WORKER_URL}?invite_code=${invite_code}&quantity=${quantity}`);
    
    if (!response.ok) {
      throw new Error(`Worker returned status: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === "Hoàn thành") {
      try {
        await prisma.usageLog.create({
          data: {
            invite: invite_code,
            quantity: parseInt(quantity),
          }
        });
      } catch (dbError) {
        console.log("Log: Không thể ghi nhận lịch sử.");
      }
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({
      status: "Lỗi",
      details: ["Máy chủ xử lý không phản hồi"] // Thông báo thân thiện cho người dùng
    }, { status: 500 });
  }
}

