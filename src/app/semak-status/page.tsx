import { PublicNav } from "@/components/layout";
import { PageHeader } from "@/components/ui";
import { StatusCheckForm } from "@/components/forms";

export default function SemakStatusPage() {
  return (
    <div className="min-h-screen">
      <PublicNav />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <PageHeader
          title="Semak Status Permohonan"
          description="Masukkan no. rujukan permohonan dan maklumat pengesahan untuk menyemak status permohonan anda."
        />
        <StatusCheckForm />
      </main>
    </div>
  );
}
