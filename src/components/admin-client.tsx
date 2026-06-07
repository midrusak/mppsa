"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Input, Select, Textarea, Alert } from "./ui";
import { formatDate, formatDateTime, TYPE_LABELS } from "@/lib/utils";

interface Application {
  id: string;
  referenceNo: string;
  type: string;
  status: string;
  namaPenuh?: string | null;
  namaPersatuan?: string | null;
  noKadPengenalan?: string | null;
  createdAt: string;
  reviewedBy?: { name: string } | null;
  member?: { noKeahlian: string } | null;
}

interface Member {
  id: string;
  noKeahlian: string;
  type: string;
  status: string;
  namaPenuh?: string | null;
  namaPersatuan?: string | null;
  noKadPengenalan?: string | null;
  negeri?: string | null;
  negeriPersatuan?: string | null;
  tarikhMula: string;
  application?: { referenceNo: string };
}

export function ApplicationFilters({
  onFilter,
  mode = "permohonan",
}: {
  onFilter: (filters: { status: string; type: string; q: string }) => void;
  mode?: "permohonan" | "ahli";
}) {
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [q, setQ] = useState("");

  return (
    <Card className="mb-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Input
          label="Carian"
          placeholder={mode === "ahli" ? "No. keahlian, nama..." : "No. rujukan, nama..."}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Semua</option>
          {mode === "ahli" ? (
            <>
              <option value="AKTIF">Aktif</option>
              <option value="TAMAT">Tamat</option>
              <option value="DIGANTUNG">Digantung</option>
            </>
          ) : (
            <>
              <option value="DIHANTAR">Dihantar</option>
              <option value="DALAM_SEMAKAN">Dalam Semakan</option>
              <option value="DILULUSKAN">Diluluskan</option>
              <option value="DITOLAK">Ditolak</option>
            </>
          )}
        </Select>
        <Select label="Jenis" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Semua</option>
          <option value="INDIVIDU">Individu</option>
          <option value="PERSATUAN">Persatuan</option>
        </Select>
        <div className="flex items-end">
          <Button onClick={() => onFilter({ status, type, q })} className="w-full">
            Tapis
          </Button>
        </div>
      </div>
    </Card>
  );
}

export function ApplicationTable({ applications }: { applications: Application[] }) {
  if (applications.length === 0) {
    return <Card><p className="text-center text-slate-500">Tiada permohonan dijumpai.</p></Card>;
  }

  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium">No. Rujukan</th>
            <th className="px-4 py-3 font-medium">Jenis</th>
            <th className="px-4 py-3 font-medium">Nama</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Tarikh</th>
            <th className="px-4 py-3 font-medium">Tindakan</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3 font-mono text-xs">{app.referenceNo}</td>
              <td className="px-4 py-3">{TYPE_LABELS[app.type]}</td>
              <td className="px-4 py-3">{app.namaPenuh ?? app.namaPersatuan ?? "-"}</td>
              <td className="px-4 py-3"><Badge status={app.status} /></td>
              <td className="px-4 py-3">{formatDate(app.createdAt)}</td>
              <td className="px-4 py-3">
                <Link href={`/admin/permohonan/${app.id}`} className="text-sppp-700 hover:underline">
                  Lihat
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function MemberTable({ members }: { members: Member[] }) {
  if (members.length === 0) {
    return <Card><p className="text-center text-slate-500">Tiada ahli dijumpai.</p></Card>;
  }

  return (
    <Card className="overflow-x-auto p-0">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium">No. Keahlian</th>
            <th className="px-4 py-3 font-medium">Jenis</th>
            <th className="px-4 py-3 font-medium">Nama</th>
            <th className="px-4 py-3 font-medium">Negeri</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Tarikh Mula</th>
            <th className="px-4 py-3 font-medium">Tindakan</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3 font-mono text-xs">{m.noKeahlian}</td>
              <td className="px-4 py-3">{TYPE_LABELS[m.type]}</td>
              <td className="px-4 py-3">{m.namaPenuh ?? m.namaPersatuan ?? "-"}</td>
              <td className="px-4 py-3">{m.negeri ?? m.negeriPersatuan ?? "-"}</td>
              <td className="px-4 py-3"><Badge status={m.status} /></td>
              <td className="px-4 py-3">{formatDate(m.tarikhMula)}</td>
              <td className="px-4 py-3">
                <Link href={`/admin/ahli/${m.id}`} className="text-sppp-700 hover:underline">
                  Lihat
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function ApplicationDetailActions({
  application,
}: {
  application: {
    id: string;
    status: string;
    member?: { noKeahlian: string } | null;
  };
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState(application.status);
  const [catatanAdmin, setCatatanAdmin] = useState("");
  const [sebabPenolakan, setSebabPenolakan] = useState("");

  async function updateStatus() {
    setLoading(true);
    setError("");
    const res = await fetch(`/api/admin/permohonan/${application.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, catatanAdmin, sebabPenolakan }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Ralat kemaskini");
      return;
    }
    router.refresh();
  }

  async function deleteApplication() {
    if (!confirm("Padam permohonan ini?")) return;
    const res = await fetch(`/api/admin/permohonan/${application.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Ralat padam");
      return;
    }
    router.push("/admin/permohonan");
    router.refresh();
  }

  if (application.status === "DILULUSKAN" && application.member) {
    return (
      <Card>
        <Alert type="success">
          Permohonan diluluskan. No. Keahlian: <strong>{application.member.noKeahlian}</strong>
        </Alert>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold">Tindakan Pentadbir</h3>
      {error && <Alert type="error" className="mb-4">{error}</Alert>}
      <div className="space-y-4">
        <Select label="Kemaskini Status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="DIHANTAR">Dihantar</option>
          <option value="DALAM_SEMAKAN">Dalam Semakan</option>
          <option value="DILULUSKAN">Luluskan</option>
          <option value="DITOLAK">Tolak</option>
        </Select>
        <Textarea label="Catatan Admin" value={catatanAdmin} onChange={(e) => setCatatanAdmin(e.target.value)} rows={3} />
        {status === "DITOLAK" && (
          <Textarea label="Sebab Penolakan *" value={sebabPenolakan} onChange={(e) => setSebabPenolakan(e.target.value)} rows={3} required />
        )}
        <div className="flex gap-3">
          <Button onClick={updateStatus} disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan Status"}
          </Button>
          {application.status !== "DILULUSKAN" && (
            <Button variant="danger" onClick={deleteApplication}>
              Padam
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export function MemberEditForm({
  member,
}: {
  member: {
    id: string;
    status: string;
    tarikhTamat?: string | null;
    noTelefon?: string | null;
    emel?: string | null;
    noTelefonPIC?: string | null;
    emelPIC?: string | null;
    bilanganAhli?: number | null;
    type: string;
  };
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    const form = new FormData(e.currentTarget);
    const res = await fetch(`/api/admin/ahli/${member.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Ralat kemaskini");
      return;
    }
    setSuccess("Rekod ahli berjaya dikemaskini.");
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm("Padam rekod ahli ini?")) return;
    const res = await fetch(`/api/admin/ahli/${member.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Ralat padam");
      return;
    }
    router.push("/admin/ahli");
    router.refresh();
  }

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold">Kemaskini Ahli</h3>
      {error && <Alert type="error" className="mb-4">{error}</Alert>}
      {success && <Alert type="success" className="mb-4">{success}</Alert>}
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <Select name="status" label="Status Keahlian" defaultValue={member.status}>
          <option value="AKTIF">Aktif</option>
          <option value="TAMAT">Tamat</option>
          <option value="DIGANTUNG">Digantung</option>
        </Select>
        <Input
          name="tarikhTamat"
          label="Tarikh Tamat"
          type="date"
          defaultValue={member.tarikhTamat ? new Date(member.tarikhTamat).toISOString().split("T")[0] : ""}
        />
        {member.type === "INDIVIDU" ? (
          <>
            <Input name="noTelefon" label="No. Telefon" defaultValue={member.noTelefon ?? ""} />
            <Input name="emel" label="Emel" type="email" defaultValue={member.emel ?? ""} />
          </>
        ) : (
          <>
            <Input name="noTelefonPIC" label="No. Telefon PIC" defaultValue={member.noTelefonPIC ?? ""} />
            <Input name="emelPIC" label="Emel PIC" type="email" defaultValue={member.emelPIC ?? ""} />
            <Input name="bilanganAhli" label="Bilangan Ahli" type="number" defaultValue={member.bilanganAhli ?? ""} />
          </>
        )}
        <div className="flex gap-3 md:col-span-2">
          <Button type="submit" disabled={loading}>{loading ? "Menyimpan..." : "Simpan"}</Button>
          <Button type="button" variant="danger" onClick={handleDelete}>Padam Ahli</Button>
        </div>
      </form>
    </Card>
  );
}

export function PermohonanListClient({ initialData }: { initialData: Application[] }) {
  const [applications, setApplications] = useState(initialData);

  async function handleFilter(filters: { status: string; type: string; q: string }) {
    const params = new URLSearchParams();
    if (filters.status) params.set("status", filters.status);
    if (filters.type) params.set("type", filters.type);
    if (filters.q) params.set("q", filters.q);
    const res = await fetch(`/api/admin/permohonan?${params}`);
    const data = await res.json();
    setApplications(data);
  }

  return (
    <>
      <ApplicationFilters onFilter={handleFilter} />
      <ApplicationTable applications={applications} />
    </>
  );
}

export function AhliListClient({ initialData }: { initialData: Member[] }) {
  const [members, setMembers] = useState(initialData);

  async function handleFilter(filters: { status: string; type: string; q: string }) {
    const params = new URLSearchParams();
    if (filters.status) params.set("status", filters.status);
    if (filters.type) params.set("type", filters.type);
    if (filters.q) params.set("q", filters.q);
    const res = await fetch(`/api/admin/ahli?${params}`);
    const data = await res.json();
    setMembers(data);
  }

  return (
    <>
      <ApplicationFilters mode="ahli" onFilter={handleFilter} />
      <MemberTable members={members} />
    </>
  );
}

export function DetailRow({ label, value }: { label: string; value?: string | null | number }) {
  return (
    <div>
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="font-medium">{value ?? "-"}</dd>
    </div>
  );
}
