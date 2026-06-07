import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { memberUpdateSchema } from "@/lib/validations";
import type { MemberStatus } from "@prisma/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    const member = await prisma.member.findUnique({
      where: { id },
      include: { application: true },
    });
    if (!member) {
      return NextResponse.json({ error: "Ahli tidak dijumpai" }, { status: 404 });
    }
    return NextResponse.json(member);
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    const body = await request.json();
    const parsed = memberUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Data tidak sah" },
        { status: 400 }
      );
    }

    const member = await prisma.member.update({
      where: { id },
      data: {
        status: parsed.data.status as MemberStatus,
        tarikhTamat: parsed.data.tarikhTamat ? new Date(parsed.data.tarikhTamat) : null,
        noTelefon: parsed.data.noTelefon || undefined,
        emel: parsed.data.emel || undefined,
        noTelefonPIC: parsed.data.noTelefonPIC || undefined,
        emelPIC: parsed.data.emelPIC || undefined,
        bilanganAhli: parsed.data.bilanganAhli ?? undefined,
      },
      include: { application: true },
    });

    return NextResponse.json(member);
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    await prisma.member.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}
