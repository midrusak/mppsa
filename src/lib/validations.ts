import { z } from "zod";

const baseFields = {
  catatanPemohon: z.string().max(1000).optional().or(z.literal("")),
  dokumenSokongan: z.string().max(500).optional().or(z.literal("")),
};

export const individuApplicationSchema = z.object({
  ...baseFields,
  namaPenuh: z.string().min(3, "Nama penuh diperlukan"),
  noKadPengenalan: z
    .string()
    .regex(/^\d{12}$/, "No. Kad Pengenalan mestilah 12 digit"),
  tarikhLahir: z.string().min(1, "Tarikh lahir diperlukan"),
  jantina: z.enum(["LELAKI", "PEREMPUAN"]),
  bangsa: z.string().min(2, "Bangsa diperlukan"),
  agama: z.string().min(2, "Agama diperlukan"),
  kategoriKecacatan: z.enum([
    "FIZIKAL",
    "PENGLIHATAN",
    "PENDENGARAN",
    "INTELEKTUAL",
    "LAIN_LAIN",
  ]),
  peringkatKecacatan: z.string().min(2, "Peringkat kecacatan diperlukan"),
  alamat: z.string().min(10, "Alamat lengkap diperlukan"),
  poskod: z.string().regex(/^\d{5}$/, "Poskod mestilah 5 digit"),
  bandar: z.string().min(2, "Bandar diperlukan"),
  negeri: z.string().min(2, "Negeri diperlukan"),
  noTelefon: z.string().min(9, "No. telefon tidak sah"),
  emel: z.string().email("Emel tidak sah"),
});

export const persatuanApplicationSchema = z.object({
  ...baseFields,
  namaPersatuan: z.string().min(5, "Nama persatuan diperlukan"),
  noPendaftaranROS: z.string().min(3, "No. pendaftaran ROS diperlukan"),
  tahunPenubuhan: z.coerce.number().min(1900).max(new Date().getFullYear()),
  alamatPersatuan: z.string().min(10, "Alamat persatuan diperlukan"),
  negeriPersatuan: z.string().min(2, "Negeri diperlukan"),
  namaPIC: z.string().min(3, "Nama PIC diperlukan"),
  jawatanPIC: z.string().min(2, "Jawatan PIC diperlukan"),
  noTelefonPIC: z.string().min(9, "No. telefon PIC tidak sah"),
  emelPIC: z.string().email("Emel PIC tidak sah"),
  bilanganAhli: z.coerce.number().min(1, "Bilangan ahli minimum 1"),
});

export const loginSchema = z.object({
  email: z.string().email("Emel tidak sah"),
  password: z.string().min(6, "Kata laluan minimum 6 aksara"),
});

export const statusUpdateSchema = z.object({
  status: z.enum(["DALAM_SEMAKAN", "DILULUSKAN", "DITOLAK"]),
  catatanAdmin: z.string().max(1000).optional().or(z.literal("")),
  sebabPenolakan: z.string().max(1000).optional().or(z.literal("")),
});

export const memberUpdateSchema = z.object({
  status: z.enum(["AKTIF", "TAMAT", "DIGANTUNG"]),
  tarikhTamat: z.string().optional().or(z.literal("")),
  noTelefon: z.string().optional().or(z.literal("")),
  emel: z.string().email().optional().or(z.literal("")),
  noTelefonPIC: z.string().optional().or(z.literal("")),
  emelPIC: z.string().email().optional().or(z.literal("")),
  bilanganAhli: z.coerce.number().optional(),
});

export const statusCheckSchema = z.object({
  referenceNo: z.string().min(5, "No. rujukan diperlukan"),
  noKadPengenalan: z.string().optional().or(z.literal("")),
  emel: z.string().optional().or(z.literal("")),
});
