import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { statusUpdateSchema } from "@/lib/validations";
import { generateMembershipNo } from "@/lib/utils";
import { ApplicationStatus, MemberStatus, MemberType } from "@prisma/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    const { id } = await params;
    const application = await prisma.application.findUnique({
      where: { id },
      include: { reviewedBy: { select: { name: true, email: true } }, member: true },
    });
    if (!application) {
      return NextResponse.json({ error: "Permohonan tidak dijumpai" }, { status: 404 });
    }
    return NextResponse.json(application);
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
    const session = await requireAuth();
    const { id } = await params;
    const body = await request.json();
    const parsed = statusUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Data tidak sah" },
        { status: 400 }
      );
    }

    const application = await prisma.application.findUnique({ where: { id } });
    if (!application) {
      return NextResponse.json({ error: "Permohonan tidak dijumpai" }, { status: 404 });
    }

    if (parsed.data.status === "DITOLAK" && !parsed.data.sebabPenolakan) {
      return NextResponse.json({ error: "Sebab penolakan diperlukan" }, { status: 400 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      const app = await tx.application.update({
        where: { id },
        data: {
          status: parsed.data.status as ApplicationStatus,
          catatanAdmin: parsed.data.catatanAdmin || null,
          sebabPenolakan: parsed.data.sebabPenolakan || null,
          reviewedById: session.id,
          reviewedAt: new Date(),
        },
      });

      if (parsed.data.status === "DILULUSKAN" && !application.member) {
        const memberType =
          application.type === "INDIVIDU" ? MemberType.INDIVIDU : MemberType.PERSATUAN;
        const prefix = application.type === "INDIVIDU" ? "IND" : "PSN";

        await tx.member.create({
          data: {
            noKeahlian: generateMembershipNo(prefix),
            type: memberType,
            status: MemberStatus.AKTIF,
            applicationId: application.id,
            namaPenuh: application.namaPenuh,
            noKadPengenalan: application.noKadPengenalan,
            tarikhLahir: application.tarikhLahir,
            jantina: application.jantina,
            bangsa: application.bangsa,
            agama: application.agama,
            kategoriKecacatan: application.kategoriKecacatan,
            peringkatKecacatan: application.peringkatKecacatan,
            alamat: application.alamat,
            poskod: application.poskod,
            bandar: application.bandar,
            negeri: application.negeri,
            noTelefon: application.noTelefon,
            emel: application.emel,
            namaPersatuan: application.namaPersatuan,
            noPendaftaranROS: application.noPendaftaranROS,
            tahunPenubuhan: application.tahunPenubuhan,
            alamatPersatuan: application.alamatPersatuan,
            negeriPersatuan: application.negeriPersatuan,
            namaPIC: application.namaPIC,
            jawatanPIC: application.jawatanPIC,
            noTelefonPIC: application.noTelefonPIC,
            emelPIC: application.emelPIC,
            bilanganAhli: application.bilanganAhli,
          },
        });
      }

      return app;
    });

    const full = await prisma.application.findUnique({
      where: { id: updated.id },
      include: { member: true, reviewedBy: { select: { name: true } } },
    });

    return NextResponse.json(full);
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
    const application = await prisma.application.findUnique({
      where: { id },
      include: { member: true },
    });
    if (!application) {
      return NextResponse.json({ error: "Permohonan tidak dijumpai" }, { status: 404 });
    }
    if (application.member) {
      return NextResponse.json(
        { error: "Permohonan yang telah diluluskan tidak boleh dipadam" },
        { status: 400 }
      );
    }
    await prisma.application.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Tidak dibenarkan" }, { status: 401 });
    }
    return NextResponse.json({ error: "Ralat pelayan" }, { status: 500 });
  }
}
