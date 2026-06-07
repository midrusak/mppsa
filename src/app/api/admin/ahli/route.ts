import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import type { MemberStatus, MemberType } from "@prisma/client";

export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") as MemberStatus | null;
    const type = searchParams.get("type") as MemberType | null;
    const q = searchParams.get("q");

    const members = await prisma.member.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(type ? { type } : {}),
        ...(q
          ? {
              OR: [
                { noKeahlian: { contains: q } },
                { namaPenuh: { contains: q } },
                { namaPersatuan: { contains: q } },
                { noKadPengenalan: { contains: q } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
      include: { application: { select: { referenceNo: true, status: true } } },
    });

    return NextResponse.json(members);
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}
