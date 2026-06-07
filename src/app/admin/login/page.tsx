import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { Logo } from "@/components/logo";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
      <div className="mb-8 text-center">
        <Logo size="lg" className="mx-auto mb-4 justify-center" />
        <h1 className="text-2xl font-bold text-slate-900">Log Masuk Pentadbir</h1>
        <p className="mt-1 text-slate-600">Sistem Pengurusan Keahlian SPPP</p>
      </div>
      <LoginForm />
      <Link href="/" className="mt-6 text-sm text-slate-500 hover:text-sppp-700">
        ← Kembali ke laman utama
      </Link>
    </div>
  );
}
