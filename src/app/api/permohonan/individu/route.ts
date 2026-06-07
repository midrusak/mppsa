import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateReferenceNo } from "@/lib/utils";
import { individuApplicationSchema } from "@/lib/validations";
import { ApplicationType } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = individuApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Data tidak sah" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const application = await prisma.application.create({
      data: {
        referenceNo: generateReferenceNo("IND"),
        type: ApplicationType.INDIVIDU,
        namaPenuh: data.namaPenuh,
        noKadPengenalan: data.noKadPengenalan,
        tarikhLahir: new Date(data.tarikhLahir),
        jantina: data.jantina,
        bangsa: data.bangsa,
        agama: data.agama,
        kategoriKecacatan: data.kategoriKecacatan,
        peringkatKecacatan: data.peringkatKecacatan,
        alamat: data.alamat,
        poskod: data.poskod,
        bandar: data.bandar,
        negeri: data.negeri,
        noTelefon: data.noTelefon,
        emel: data.emel,
        catatanPemohon: data.catatanPemohon || null,
        dokumenSokongan: data.dokumenSokongan || null,
      },
    });

    return NextResponse.json({
      success: true,
      referenceNo: application.referenceNo,
      message: "Permohonan keahlian individu berjaya dihantar.",
    });
  } catch {
    return NextResponse.json({ error: "Ralat menyimpan permohonan" }, { status: 500 });
  }
}
