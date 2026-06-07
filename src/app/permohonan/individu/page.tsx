import { PublicNav } from "@/components/layout";
import { PageHeader } from "@/components/ui";
import { IndividuForm } from "@/components/forms";

export default function PermohonanIndividuPage() {
  return (
    <div className="min-h-screen">
      <PublicNav />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <PageHeader
          title="Permohonan Keahlian Individu"
          description="Borang permohonan keahlian untuk ahli individu / orang ramai Persatuan Sukan Petanque Para Malaysia."
        />
        <IndividuForm />
      </main>
    </div>
  );
}
