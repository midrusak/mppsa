import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader, Card, Badge } from "@/components/ui";
import { MemberEditForm, DetailRow } from "@/components/admin-client";
import { formatDate, TYPE_LABELS, GENDER_LABELS, DISABILITY_LABELS } from "@/lib/utils";

export default async function AdminAhliDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await prisma.member.findUnique({
    where: { id },
    include: { application: true },
  });

  if (!member) notFound();

  return (
    <div>
      <PageHeader
        title={member.noKeahlian}
        description={`${TYPE_LABELS[member.type]} · ${member.namaPenuh ?? member.namaPersatuan}`}
        action={
          <Link href="/admin/ahli" className="text-sm text-sppp-700 hover:underline">
            ← Kembali
          </Link>
        }
      />

      <div className="mb-6">
        <Badge status={member.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 text-lg font-semibold">Maklumat Ahli</h3>
          <dl className="grid gap-4 md:grid-cols-2">
            <DetailRow label="No. Keahlian" value={member.noKeahlian} />
            <DetailRow label="No. Rujukan Permohonan" value={member.application.referenceNo} />
            <DetailRow label="Tarikh Mula" value={formatDate(member.tarikhMula)} />
            <DetailRow label="Tarikh Tamat" value={formatDate(member.tarikhTamat)} />
            {member.type === "INDIVIDU" ? (
              <>
                <DetailRow label="Nama Penuh" value={member.namaPenuh} />
                <DetailRow label="No. Kad Pengenalan" value={member.noKadPengenalan} />
                <DetailRow label="Jantina" value={member.jantina ? GENDER_LABELS[member.jantina] : null} />
                <DetailRow label="Kategori Kecacatan" value={member.kategoriKecacatan ? DISABILITY_LABELS[member.kategoriKecacatan] : null} />
                <DetailRow label="Negeri" value={member.negeri} />
                <DetailRow label="No. Telefon" value={member.noTelefon} />
                <DetailRow label="Emel" value={member.emel} />
              </>
            ) : (
              <>
                <DetailRow label="Nama Persatuan" value={member.namaPersatuan} />
                <DetailRow label="No. ROS" value={member.noPendaftaranROS} />
                <DetailRow label="Negeri" value={member.negeriPersatuan} />
                <DetailRow label="Bilangan Ahli" value={member.bilanganAhli} />
                <DetailRow label="Nama PIC" value={member.namaPIC} />
                <DetailRow label="No. Telefon PIC" value={member.noTelefonPIC} />
                <DetailRow label="Emel PIC" value={member.emelPIC} />
              </>
            )}
          </dl>
        </Card>

        <MemberEditForm member={JSON.parse(JSON.stringify(member))} />
      </div>
    </div>
  );
}
