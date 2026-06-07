import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

const sizes = {
  sm: 40,
  md: 56,
  lg: 80,
  xl: 120,
};

export function Logo({ size = "md", className, showText = false, textClassName }: LogoProps) {
  const px = sizes[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/logo.png"
        alt="Logo Persatuan Sukan Petanque Para Malaysia"
        width={px}
        height={px}
        className="rounded-full object-cover shadow-sm ring-2 ring-white/20"
        priority
      />
      {showText && (
        <div className={textClassName}>
          <p className="text-sm font-semibold text-slate-900">Persatuan Sukan Petanque Para Malaysia</p>
          <p className="text-xs text-slate-500">Sistem Pengurusan Keahlian</p>
        </div>
      )}
    </div>
  );
}
