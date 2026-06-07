import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import type { ApplicationStatus, ApplicationType } from "@prisma/client";

export async function GET(request: Request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") as ApplicationStatus | null;
    const type = searchParams.get("type") as ApplicationType | null;
    const q = searchParams.get("q");

    const applications = await prisma.application.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(type ? { type } : {}),
        ...(q
          ? {
              OR: [
                { referenceNo: { contains: q } },
                { namaPenuh: { contains: q } },
                { namaPersatuan: { contains: q } },
                { noKadPengenalan: { contains: q } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
      include: { reviewedBy: { select: { name: true } }, member: true },
    });

    return NextResponse.json(applications);
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}
