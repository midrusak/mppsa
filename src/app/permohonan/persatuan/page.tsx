import { PublicNav } from "@/components/layout";
import { PageHeader } from "@/components/ui";
import { PersatuanForm } from "@/components/forms";

export default function PermohonanPersatuanPage() {
  return (
    <div className="min-h-screen">
      <PublicNav />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <PageHeader
          title="Permohonan Keahlian Persatuan Sukan"
          description="Borang permohonan keahlian untuk persatuan sukan, kelab dan organisasi berdaftar."
        />
        <PersatuanForm />
      </main>
    </div>
  );
}
