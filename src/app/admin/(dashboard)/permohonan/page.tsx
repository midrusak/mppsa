import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/ui";
import { PermohonanListClient } from "@/components/admin-client";

export default async function AdminPermohonanPage() {
  const applications = await prisma.application.findMany({
    orderBy: { createdAt: "desc" },
    include: { reviewedBy: { select: { name: true } }, member: true },
  });

  return (
    <div>
      <PageHeader
        title="Pengurusan Permohonan"
        description="Senarai, semakan, kelulusan dan penolakan permohonan keahlian."
      />
      <PermohonanListClient initialData={JSON.parse(JSON.stringify(applications))} />
    </div>
  );
}
