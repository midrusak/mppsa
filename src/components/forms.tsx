"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input, Select, Textarea, Button, Alert, Card } from "./ui";
import { NEGERI_MALAYSIA } from "@/lib/utils";

export function IndividuForm() {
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
    const payload = Object.fromEntries(form.entries());

    const res = await fetch("/api/permohonan/individu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Ralat menghantar permohonan");
      return;
    }

    setSuccess(`Permohonan berjaya! No. Rujukan: ${data.referenceNo}`);
    e.currentTarget.reset();
    setTimeout(() => router.push("/semak-status"), 3000);
  }

  return (
    <Card>
      {error && <Alert type="error" className="mb-4">{error}</Alert>}
      {success && <Alert type="success" className="mb-4">{success}</Alert>}
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <Input name="namaPenuh" label="Nama Penuh *" required className="md:col-span-2" />
        <Input name="noKadPengenalan" label="No. Kad Pengenalan *" required maxLength={12} placeholder="Contoh: 901231015432" />
        <Input name="tarikhLahir" label="Tarikh Lahir *" type="date" required />
        <Select name="jantina" label="Jantina *" required>
          <option value="">Pilih jantina</option>
          <option value="LELAKI">Lelaki</option>
          <option value="PEREMPUAN">Perempuan</option>
        </Select>
        <Input name="bangsa" label="Bangsa *" required />
        <Input name="agama" label="Agama *" required />
        <Select name="kategoriKecacatan" label="Kategori Kecacatan *" required>
          <option value="">Pilih kategori</option>
          <option value="FIZIKAL">Fizikal</option>
          <option value="PENGLIHATAN">Penglihatan</option>
          <option value="PENDENGARAN">Pendengaran</option>
          <option value="INTELEKTUAL">Intelektual</option>
          <option value="LAIN_LAIN">Lain-lain</option>
        </Select>
        <Input name="peringkatKecacatan" label="Peringkat Kecacatan *" required placeholder="Contoh: Amatur, Elite" />
        <Textarea name="alamat" label="Alamat Penuh *" required className="md:col-span-2" rows={3} />
        <Input name="poskod" label="Poskod *" required maxLength={5} />
        <Input name="bandar" label="Bandar *" required />
        <Select name="negeri" label="Negeri *" required>
          <option value="">Pilih negeri</option>
          {NEGERI_MALAYSIA.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </Select>
        <Input name="noTelefon" label="No. Telefon *" required type="tel" />
        <Input name="emel" label="Emel *" required type="email" />
        <Input name="dokumenSokongan" label="Dokumen Sokongan (pautan/rujukan)" className="md:col-span-2" placeholder="Contoh: pautan Google Drive dokumen sokongan" />
        <Textarea name="catatanPemohon" label="Catatan Tambahan" className="md:col-span-2" rows={3} />
        <div className="md:col-span-2">
          <Button type="submit" disabled={loading} size="lg">
            {loading ? "Menghantar..." : "Hantar Permohonan"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export function PersatuanForm() {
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
    const payload = Object.fromEntries(form.entries());

    const res = await fetch("/api/permohonan/persatuan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Ralat menghantar permohonan");
      return;
    }

    setSuccess(`Permohonan berjaya! No. Rujukan: ${data.referenceNo}`);
    e.currentTarget.reset();
    setTimeout(() => router.push("/semak-status"), 3000);
  }

  return (
    <Card>
      {error && <Alert type="error" className="mb-4">{error}</Alert>}
      {success && <Alert type="success" className="mb-4">{success}</Alert>}
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <h3 className="text-lg font-semibold md:col-span-2">Maklumat Persatuan</h3>
        <Input name="namaPersatuan" label="Nama Persatuan *" required className="md:col-span-2" />
        <Input name="noPendaftaranROS" label="No. Pendaftaran ROS *" required />
        <Input name="tahunPenubuhan" label="Tahun Penubuhan *" required type="number" min={1900} max={new Date().getFullYear()} />
        <Textarea name="alamatPersatuan" label="Alamat Persatuan *" required className="md:col-span-2" rows={3} />
        <Select name="negeriPersatuan" label="Negeri *" required>
          <option value="">Pilih negeri</option>
          {NEGERI_MALAYSIA.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </Select>
        <Input name="bilanganAhli" label="Bilangan Ahli *" required type="number" min={1} />

        <h3 className="mt-4 text-lg font-semibold md:col-span-2">Maklumat PIC (Person In Charge)</h3>
        <Input name="namaPIC" label="Nama PIC *" required />
        <Input name="jawatanPIC" label="Jawatan PIC *" required />
        <Input name="noTelefonPIC" label="No. Telefon PIC *" required type="tel" />
        <Input name="emelPIC" label="Emel PIC *" required type="email" />
        <Input name="dokumenSokongan" label="Dokumen Sokongan (pautan/rujukan)" className="md:col-span-2" />
        <Textarea name="catatanPemohon" label="Catatan Tambahan" className="md:col-span-2" rows={3} />
        <div className="md:col-span-2">
          <Button type="submit" disabled={loading} size="lg">
            {loading ? "Menghantar..." : "Hantar Permohonan"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export function StatusCheckForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    referenceNo: string;
    type: string;
    status: string;
    createdAt: string;
    reviewedAt: string | null;
    sebabPenolakan: string | null;
    membershipNo: string | null;
  } | null>(null);
  const [checkType, setCheckType] = useState<"INDIVIDU" | "PERSATUAN">("INDIVIDU");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    const res = await fetch("/api/permohonan/semak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Ralat semakan status");
      return;
    }
    setResult(data);
  }

  const statusLabels: Record<string, string> = {
    DRAF: "Draf",
    DIHANTAR: "Dihantar - Menunggu Semakan",
    DALAM_SEMAKAN: "Dalam Semakan",
    DILULUSKAN: "Diluluskan",
    DITOLAK: "Ditolak",
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="mb-4 flex gap-2">
          <Button
            type="button"
            variant={checkType === "INDIVIDU" ? "primary" : "secondary"}
            onClick={() => setCheckType("INDIVIDU")}
          >
            Ahli Individu
          </Button>
          <Button
            type="button"
            variant={checkType === "PERSATUAN" ? "primary" : "secondary"}
            onClick={() => setCheckType("PERSATUAN")}
          >
            Persatuan Sukan
          </Button>
        </div>
        {error && <Alert type="error" className="mb-4">{error}</Alert>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input name="referenceNo" label="No. Rujukan Permohonan *" required placeholder="Contoh: SPPP-IND-2026-12345" />
          {checkType === "INDIVIDU" ? (
            <>
              <Input name="noKadPengenalan" label="No. Kad Pengenalan" maxLength={12} placeholder="Atau masukkan emel di bawah" />
              <Input name="emel" label="Emel" type="email" placeholder="Sama seperti dalam permohonan" />
            </>
          ) : (
            <Input name="emel" label="Emel PIC *" type="email" required />
          )}
          <Button type="submit" disabled={loading}>
            {loading ? "Menyemak..." : "Semak Status"}
          </Button>
        </form>
      </Card>

      {result && (
        <Card>
          <h3 className="mb-4 text-lg font-semibold">Keputusan Semakan</h3>
          <dl className="grid gap-3 text-sm md:grid-cols-2">
            <div><dt className="text-slate-500">No. Rujukan</dt><dd className="font-medium">{result.referenceNo}</dd></div>
            <div><dt className="text-slate-500">Jenis</dt><dd className="font-medium">{result.type === "INDIVIDU" ? "Ahli Individu" : "Persatuan Sukan"}</dd></div>
            <div><dt className="text-slate-500">Status</dt><dd className="font-medium text-sppp-700">{statusLabels[result.status] ?? result.status}</dd></div>
            <div><dt className="text-slate-500">Tarikh Permohonan</dt><dd className="font-medium">{new Date(result.createdAt).toLocaleDateString("ms-MY")}</dd></div>
            {result.reviewedAt && (
              <div><dt className="text-slate-500">Tarikh Semakan</dt><dd className="font-medium">{new Date(result.reviewedAt).toLocaleDateString("ms-MY")}</dd></div>
            )}
            {result.membershipNo && (
              <div><dt className="text-slate-500">No. Keahlian</dt><dd className="font-bold text-sppp-700">{result.membershipNo}</dd></div>
            )}
            {result.sebabPenolakan && (
              <div className="md:col-span-2"><dt className="text-slate-500">Sebab Penolakan</dt><dd className="font-medium text-red-700">{result.sebabPenolakan}</dd></div>
            )}
          </dl>
        </Card>
      )}
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Log masuk gagal");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md">
      {error && <Alert type="error" className="mb-4">{error}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input name="email" label="Emel" type="email" required />
        <Input name="password" label="Kata Laluan" type="password" required />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Log masuk..." : "Log Masuk"}
        </Button>
      </form>
    </Card>
  );
}
