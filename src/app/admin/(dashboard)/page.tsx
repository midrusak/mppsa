import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader, StatCard, Card, Badge } from "@/components/ui";
import { FileText, Users, Clock, CheckCircle, XCircle } from "lucide-react";
import { formatDate, TYPE_LABELS } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [
    totalApplications,
    pendingApplications,
    approvedApplications,
    rejectedApplications,
    totalMembers,
    activeMembers,
    individuMembers,
    persatuanMembers,
    recentApplications,
  ] = await Promise.all([
    prisma.application.count(),
    prisma.application.count({ where: { status: { in: ["DIHANTAR", "DALAM_SEMAKAN"] } } }),
    prisma.application.count({ where: { status: "DILULUSKAN" } }),
    prisma.application.count({ where: { status: "DITOLAK" } }),
    prisma.member.count(),
    prisma.member.count({ where: { status: "AKTIF" } }),
    prisma.member.count({ where: { type: "INDIVIDU" } }),
    prisma.member.count({ where: { type: "PERSATUAN" } }),
    prisma.application.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        referenceNo: true,
        type: true,
        status: true,
        namaPenuh: true,
        namaPersatuan: true,
        createdAt: true,
      },
    }),
  ]);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Ringkasan permohonan dan keahlian Persatuan Sukan Petanque Para Malaysia."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Jumlah Permohonan" value={totalApplications} icon={<FileText size={24} />} />
        <StatCard label="Menunggu Semakan" value={pendingApplications} icon={<Clock size={24} />} />
        <StatCard label="Diluluskan" value={approvedApplications} icon={<CheckCircle size={24} />} />
        <StatCard label="Ditolak" value={rejectedApplications} icon={<XCircle size={24} />} />
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Jumlah Ahli" value={totalMembers} icon={<Users size={24} />} />
        <StatCard label="Ahli Aktif" value={activeMembers} icon={<Users size={24} />} />
        <StatCard label="Ahli Individu" value={individuMembers} icon={<Users size={24} />} />
        <StatCard label="Persatuan Sukan" value={persatuanMembers} icon={<Users size={24} />} />
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Permohonan Terkini</h2>
          <Link href="/admin/permohonan" className="text-sm font-medium text-sppp-700 hover:underline">
            Lihat Semua →
          </Link>
        </div>
        <div className="space-y-3">
          {recentApplications.map((app) => (
            <Link
              key={app.id}
              href={`/admin/permohonan/${app.id}`}
              className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50"
            >
              <div>
                <p className="font-medium">{app.namaPenuh ?? app.namaPersatuan}</p>
                <p className="text-xs text-slate-500">
                  {app.referenceNo} · {TYPE_LABELS[app.type]} · {formatDate(app.createdAt)}
                </p>
              </div>
              <Badge status={app.status} />
            </Link>
          ))}
          {recentApplications.length === 0 && (
            <p className="text-center text-slate-500">Tiada permohonan lagi.</p>
          )}
        </div>
      </Card>
    </div>
  );
}
