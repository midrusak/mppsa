import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";

export async function GET() {
  try {
    await requireAuth();

    const [
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      totalMembers,
      activeMembers,
      individuMembers,
      persatuanMembers,
    ] = await Promise.all([
      prisma.application.count(),
      prisma.application.count({
        where: { status: { in: ["DIHANTAR", "DALAM_SEMAKAN"] } },
      }),
      prisma.application.count({ where: { status: "DILULUSKAN" } }),
      prisma.application.count({ where: { status: "DITOLAK" } }),
      prisma.member.count(),
      prisma.member.count({ where: { status: "AKTIF" } }),
      prisma.member.count({ where: { type: "INDIVIDU" } }),
      prisma.member.count({ where: { type: "PERSATUAN" } }),
    ]);

    const recentApplications = await prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        referenceNo: true,
        type: true,
        status: true,
        namaPenuh: true,
        namaPersatuan: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      totalMembers,
      activeMembers,
      individuMembers,
      persatuanMembers,
      recentApplications,
    });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}
