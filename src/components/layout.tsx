import Link from "next/link";
import { Users, FileText, LayoutDashboard, LogOut, Home, Search } from "lucide-react";
import { getSession } from "@/lib/auth";
import { logoutAction } from "@/actions/auth";
import { Button } from "./ui";
import { Logo } from "./logo";

export async function PublicNav() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/">
          <Logo size="sm" showText />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="hover:text-sppp-700">Utama</Link>
          <Link href="/permohonan/individu" className="hover:text-sppp-700">Permohonan Individu</Link>
          <Link href="/permohonan/persatuan" className="hover:text-sppp-700">Permohonan Persatuan</Link>
          <Link href="/semak-status" className="hover:text-sppp-700">Semak Status</Link>
          <Link href="/admin/login" className="rounded-lg bg-sppp-700 px-3 py-1.5 text-white hover:bg-sppp-800">
            Log Masuk Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}

export async function AdminSidebar() {
  const session = await getSession();
  if (!session) return null;

  const links = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/permohonan", label: "Permohonan", icon: FileText },
    { href: "/admin/ahli", label: "Ahli", icon: Users },
  ];

  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-6">
        <Logo size="sm" className="mb-3" />
        <p className="font-semibold text-slate-900">Panel Pentadbir</p>
        <p className="text-sm text-slate-500">{session.name}</p>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-sppp-50 hover:text-sppp-800"
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <Home size={18} />
          Laman Awam
        </Link>
        <Link
          href="/semak-status"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <Search size={18} />
          Semak Status
        </Link>
      </nav>
      <form action={logoutAction} className="border-t border-slate-200 p-4">
        <Button type="submit" variant="ghost" className="w-full justify-start gap-2">
          <LogOut size={18} />
          Log Keluar
        </Button>
      </form>
    </aside>
  );
}
