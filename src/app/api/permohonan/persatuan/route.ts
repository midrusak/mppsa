import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateReferenceNo } from "@/lib/utils";
import { persatuanApplicationSchema } from "@/lib/validations";
import { ApplicationType } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = persatuanApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Data tidak sah" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const application = await prisma.application.create({
      data: {
        referenceNo: generateReferenceNo("PSN"),
        type: ApplicationType.PERSATUAN,
        namaPersatuan: data.namaPersatuan,
        noPendaftaranROS: data.noPendaftaranROS,
        tahunPenubuhan: data.tahunPenubuhan,
        alamatPersatuan: data.alamatPersatuan,
        negeriPersatuan: data.negeriPersatuan,
        namaPIC: data.namaPIC,
        jawatanPIC: data.jawatanPIC,
        noTelefonPIC: data.noTelefonPIC,
        emelPIC: data.emelPIC,
        bilanganAhli: data.bilanganAhli,
        catatanPemohon: data.catatanPemohon || null,
        dokumenSokongan: data.dokumenSokongan || null,
      },
    });

    return NextResponse.json({
      success: true,
      referenceNo: application.referenceNo,
      message: "Permohonan keahlian persatuan berjaya dihantar.",
    });
  } catch {
    return NextResponse.json({ error: "Ralat menyimpan permohonan" }, { status: 500 });
  }
}
