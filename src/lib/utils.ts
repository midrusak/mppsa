import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "-";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("ms-MY", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return "-";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleString("ms-MY", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function generateReferenceNo(type: "IND" | "PSN"): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `SPPP-${type}-${year}-${random}`;
}

export function generateMembershipNo(type: "IND" | "PSN"): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `AH-${type}-${year}-${random}`;
}

export const NEGERI_MALAYSIA = [
  "Johor",
  "Kedah",
  "Kelantan",
  "Melaka",
  "Negeri Sembilan",
  "Pahang",
  "Perak",
  "Perlis",
  "Pulau Pinang",
  "Sabah",
  "Sarawak",
  "Selangor",
  "Terengganu",
  "Wilayah Persekutuan Kuala Lumpur",
  "Wilayah Persekutuan Labuan",
  "Wilayah Persekutuan Putrajaya",
];

export const STATUS_LABELS: Record<string, string> = {
  DRAF: "Draf",
  DIHANTAR: "Dihantar",
  DALAM_SEMAKAN: "Dalam Semakan",
  DILULUSKAN: "Diluluskan",
  DITOLAK: "Ditolak",
  AKTIF: "Aktif",
  TAMAT: "Tamat",
  DIGANTUNG: "Digantung",
};

export const TYPE_LABELS: Record<string, string> = {
  INDIVIDU: "Ahli Individu",
  PERSATUAN: "Persatuan Sukan",
};

export const GENDER_LABELS: Record<string, string> = {
  LELAKI: "Lelaki",
  PEREMPUAN: "Perempuan",
};

export const DISABILITY_LABELS: Record<string, string> = {
  FIZIKAL: "Fizikal",
  PENGLIHATAN: "Penglihatan",
  PENDENGARAN: "Pendengaran",
  INTELEKTUAL: "Intelektual",
  LAIN_LAIN: "Lain-lain",
};
