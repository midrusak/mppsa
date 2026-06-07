import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader, Card, Badge } from "@/components/ui";
import { ApplicationDetailActions, DetailRow } from "@/components/admin-client";
import { formatDate, formatDateTime, TYPE_LABELS, GENDER_LABELS, DISABILITY_LABELS } from "@/lib/utils";

export default async function AdminPermohonanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = await prisma.application.findUnique({
    where: { id },
    include: { reviewedBy: { select: { name: true, email: true } }, member: true },
  });

  if (!application) notFound();

  return (
    <div>
      <PageHeader
        title={`Permohonan ${application.referenceNo}`}
        description={`${TYPE_LABELS[application.type]} · ${formatDateTime(application.createdAt)}`}
        action={
          <Link href="/admin/permohonan" className="text-sm text-sppp-700 hover:underline">
            ← Kembali
          </Link>
        }
      />

      <div className="mb-6 flex items-center gap-3">
        <Badge status={application.status} />
        {application.member && (
          <span className="text-sm font-medium text-sppp-700">
            No. Keahlian: {application.member.noKeahlian}
          </span>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 text-lg font-semibold">
            {application.type === "INDIVIDU" ? "Maklumat Individu" : "Maklumat Persatuan"}
          </h3>
          <dl className="grid gap-4 md:grid-cols-2">
            {application.type === "INDIVIDU" ? (
              <>
                <DetailRow label="Nama Penuh" value={application.namaPenuh} />
                <DetailRow label="No. Kad Pengenalan" value={application.noKadPengenalan} />
                <DetailRow label="Tarikh Lahir" value={formatDate(application.tarikhLahir)} />
                <DetailRow label="Jantina" value={application.jantina ? GENDER_LABELS[application.jantina] : null} />
                <DetailRow label="Bangsa" value={application.bangsa} />
                <DetailRow label="Agama" value={application.agama} />
                <DetailRow label="Kategori Kecacatan" value={application.kategoriKecacatan ? DISABILITY_LABELS[application.kategoriKecacatan] : null} />
                <DetailRow label="Peringkat Kecacatan" value={application.peringkatKecacatan} />
                <DetailRow label="Alamat" value={application.alamat} />
                <DetailRow label="Poskod" value={application.poskod} />
                <DetailRow label="Bandar" value={application.bandar} />
                <DetailRow label="Negeri" value={application.negeri} />
                <DetailRow label="No. Telefon" value={application.noTelefon} />
                <DetailRow label="Emel" value={application.emel} />
              </>
            ) : (
              <>
                <DetailRow label="Nama Persatuan" value={application.namaPersatuan} />
                <DetailRow label="No. Pendaftaran ROS" value={application.noPendaftaranROS} />
                <DetailRow label="Tahun Penubuhan" value={application.tahunPenubuhan} />
                <DetailRow label="Alamat Persatuan" value={application.alamatPersatuan} />
                <DetailRow label="Negeri" value={application.negeriPersatuan} />
                <DetailRow label="Bilangan Ahli" value={application.bilanganAhli} />
                <DetailRow label="Nama PIC" value={application.namaPIC} />
                <DetailRow label="Jawatan PIC" value={application.jawatanPIC} />
                <DetailRow label="No. Telefon PIC" value={application.noTelefonPIC} />
                <DetailRow label="Emel PIC" value={application.emelPIC} />
              </>
            )}
            <DetailRow label="Dokumen Sokongan" value={application.dokumenSokongan} />
            <DetailRow label="Catatan Pemohon" value={application.catatanPemohon} />
          </dl>
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="mb-4 text-lg font-semibold">Maklumat Semakan</h3>
            <dl className="grid gap-4">
              <DetailRow label="Disemak Oleh" value={application.reviewedBy?.name} />
              <DetailRow label="Tarikh Semakan" value={formatDateTime(application.reviewedAt)} />
              <DetailRow label="Catatan Admin" value={application.catatanAdmin} />
              <DetailRow label="Sebab Penolakan" value={application.sebabPenolakan} />
            </dl>
          </Card>

          <ApplicationDetailActions
            application={JSON.parse(JSON.stringify({
              id: application.id,
              status: application.status,
              member: application.member,
            }))}
          />
        </div>
      </div>
    </div>
  );
}
