import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { statusCheckSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = statusCheckSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Data tidak sah" },
        { status: 400 }
      );
    }

    const { referenceNo, noKadPengenalan, emel } = parsed.data;
    const application = await prisma.application.findUnique({
      where: { referenceNo },
      include: { member: true },
    });

    if (!application) {
      return NextResponse.json({ error: "Permohonan tidak dijumpai" }, { status: 404 });
    }

    if (application.type === "INDIVIDU") {
      const icMatch = noKadPengenalan && application.noKadPengenalan === noKadPengenalan;
      const emailMatch = emel && application.emel === emel;
      if (!icMatch && !emailMatch) {
        return NextResponse.json(
          { error: "No. Kad Pengenalan atau emel tidak sepadan" },
          { status: 403 }
        );
      }
    } else {
      const emailMatch = emel && application.emelPIC === emel;
      if (!emailMatch) {
        return NextResponse.json({ error: "Emel PIC tidak sepadan" }, { status: 403 });
      }
    }

    return NextResponse.json({
      referenceNo: application.referenceNo,
      type: application.type,
      status: application.status,
      createdAt: application.createdAt,
      reviewedAt: application.reviewedAt,
      sebabPenolakan: application.sebabPenolakan,
      membershipNo: application.member?.noKeahlian ?? null,
    });
  } catch {
    return NextResponse.json({ error: "Ralat semakan status" }, { status: 500 });
  }
}
