import Link from "next/link";
import { PublicNav } from "@/components/layout";
import { Card, Button } from "@/components/ui";
import { Logo } from "@/components/logo";
import { UserPlus, Building2, Search, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <PublicNav />
      <main>
        <section className="bg-gradient-to-br from-sppp-800 via-sppp-700 to-sppp-900 px-4 py-20 text-white">
          <div className="mx-auto max-w-6xl">
            <Logo size="xl" className="mb-6" />
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-sppp-200">
              Persatuan Sukan Petanque Para Malaysia
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
              Sistem Pengurusan Keahlian SPPP
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-sppp-100">
              Platform dalam talian untuk permohonan keahlian ahli individu dan persatuan sukan.
              Semak status permohonan anda pada bila-bila masa.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/permohonan/individu">
                <Button size="lg" className="bg-white text-sppp-800 hover:bg-sppp-50">
                  Mohon Keahlian Individu
                </Button>
              </Link>
              <Link href="/permohonan/persatuan">
                <Button size="lg" variant="secondary" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Mohon Keahlian Persatuan
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">Perkhidmatan Dalam Talian</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sppp-100 text-sppp-700">
                <UserPlus size={24} />
              </div>
              <h3 className="font-semibold">Ahli Individu</h3>
              <p className="mt-2 text-sm text-slate-600">
                Permohonan keahlian untuk atlet dan individu orang ramai yang berminat dengan para petanque.
              </p>
              <Link href="/permohonan/individu" className="mt-4 inline-block text-sm font-medium text-sppp-700 hover:underline">
                Buat Permohonan →
              </Link>
            </Card>
            <Card className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sppp-100 text-sppp-700">
                <Building2 size={24} />
              </div>
              <h3 className="font-semibold">Persatuan Sukan</h3>
              <p className="mt-2 text-sm text-slate-600">
                Permohonan keahlian untuk persatuan sukan, kelab dan organisasi berdaftar.
              </p>
              <Link href="/permohonan/persatuan" className="mt-4 inline-block text-sm font-medium text-sppp-700 hover:underline">
                Buat Permohonan →
              </Link>
            </Card>
            <Card className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sppp-100 text-sppp-700">
                <Search size={24} />
              </div>
              <h3 className="font-semibold">Semak Status</h3>
              <p className="mt-2 text-sm text-slate-600">
                Semak status permohonan keahlian anda menggunakan no. rujukan permohonan.
              </p>
              <Link href="/semak-status" className="mt-4 inline-block text-sm font-medium text-sppp-700 hover:underline">
                Semak Sekarang →
              </Link>
            </Card>
            <Card className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sppp-100 text-sppp-700">
                <Shield size={24} />
              </div>
              <h3 className="font-semibold">Panel Pentadbir</h3>
              <p className="mt-2 text-sm text-slate-600">
                Pentadbir SPPP mengurus permohonan, kelulusan dan rekod keahlian.
              </p>
              <Link href="/admin/login" className="mt-4 inline-block text-sm font-medium text-sppp-700 hover:underline">
                Log Masuk Admin →
              </Link>
            </Card>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-xl font-bold">Proses Permohonan</h2>
            <div className="grid gap-4 md:grid-cols-4">
              {[
                { step: "1", title: "Isi Borang", desc: "Lengkapkan borang permohonan dalam talian" },
                { step: "2", title: "Hantar", desc: "Terima no. rujukan permohonan anda" },
                { step: "3", title: "Semakan", desc: "Pentadbir SPPP menyemak permohonan" },
                { step: "4", title: "Kelulusan", desc: "Terima no. keahlian jika diluluskan" },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 rounded-xl border border-slate-200 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sppp-700 text-sm font-bold text-white">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-slate-900 px-4 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Persatuan Sukan Petanque Para Malaysia. Hak cipta terpelihara.
      </footer>
    </div>
  );
}
