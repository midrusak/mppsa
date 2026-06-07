import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white p-6 shadow-sm", className)}>
      {children}
    </div>
  );
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}) {
  const variants = {
    primary: "bg-sppp-700 text-white hover:bg-sppp-800",
    secondary: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-slate-600 hover:bg-slate-100",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function Input({ className, label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
      <input
        className={cn(
          "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sppp-500 focus:ring-2 focus:ring-sppp-200",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function Select({ className, label, error, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
      <select
        className={cn(
          "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sppp-500 focus:ring-2 focus:ring-sppp-200",
          error && "border-red-500",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function Textarea({ className, label, error, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
      <textarea
        className={cn(
          "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sppp-500 focus:ring-2 focus:ring-sppp-200",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function Badge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    DRAF: "bg-slate-100 text-slate-700",
    DIHANTAR: "bg-blue-100 text-blue-700",
    DALAM_SEMAKAN: "bg-amber-100 text-amber-800",
    DILULUSKAN: "bg-green-100 text-green-700",
    DITOLAK: "bg-red-100 text-red-700",
    AKTIF: "bg-green-100 text-green-700",
    TAMAT: "bg-slate-100 text-slate-600",
    DIGANTUNG: "bg-orange-100 text-orange-700",
  };
  const labels: Record<string, string> = {
    DRAF: "Draf",
    DIHANTAR: "Dihantar",
    DALAM_SEMAKAN: "Dalam Semakan",
    DILULUSKAN: "Diluluskan",
    DITOLAK: "Ditolak",
    AKTIF: "Aktif",
    TAMAT: "Tamat",
    DIGANTUNG: "Digantung",
  };
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", colors[status] ?? "bg-slate-100 text-slate-700")}>
      {labels[status] ?? status}
    </span>
  );
}

export function Alert({ type = "info", className, children }: { type?: "info" | "success" | "error"; className?: string; children: React.ReactNode }) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-800",
    success: "border-green-200 bg-green-50 text-green-800",
    error: "border-red-200 bg-red-50 text-red-800",
  };
  return <div className={cn("rounded-lg border px-4 py-3 text-sm", styles[type], className)}>{children}</div>;
}

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, icon }: { label: string; value: number | string; icon?: React.ReactNode }) {
  return (
    <Card className="flex items-center gap-4">
      {icon && <div className="rounded-xl bg-sppp-100 p-3 text-sppp-700">{icon}</div>}
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>
    </Card>
  );
}
