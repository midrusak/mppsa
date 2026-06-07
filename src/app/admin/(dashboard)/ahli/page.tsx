import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/ui";
import { AhliListClient } from "@/components/admin-client";

export default async function AdminAhliPage() {
  const members = await prisma.member.findMany({
    orderBy: { createdAt: "desc" },
    include: { application: { select: { referenceNo: true } } },
  });

  return (
    <div>
      <PageHeader
        title="Pengurusan Ahli"
        description="Senarai ahli berdaftar — individu dan persatuan sukan."
      />
      <AhliListClient initialData={JSON.parse(JSON.stringify(members))} />
    </div>
  );
}
