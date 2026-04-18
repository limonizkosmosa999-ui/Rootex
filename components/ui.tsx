"use client";

import Link from "next/link";
import { ComponentProps, forwardRef } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const Button = forwardRef<
  HTMLButtonElement,
  ComponentProps<"button"> & { variant?: "primary" | "secondary" | "ghost" }
>(function Button({ className, variant = "primary", ...props }, ref) {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-[var(--rx-primary)] text-white hover:brightness-110 shadow-sm",
    secondary:
      "bg-[var(--rx-secondary)] text-slate-900 hover:brightness-105 shadow-sm",
    ghost:
      "bg-transparent text-slate-900 hover:bg-black/5 border border-black/10",
  } as const;
  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
});

export function TextField({
  label,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold text-slate-700">{label}</div>
      <input
        {...props}
        className={cn(
          "w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--rx-secondary)]",
          props.className
        )}
      />
    </label>
  );
}

export function TextAreaField({
  label,
  ...props
}: ComponentProps<"textarea"> & { label: string }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold text-slate-700">{label}</div>
      <textarea
        {...props}
        className={cn(
          "w-full min-h-28 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--rx-secondary)]",
          props.className
        )}
      />
    </label>
  );
}

export function Card({
  title,
  children,
  right,
  className,
}: {
  title?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rx-card rx-shadow p-4", className)}>
      {(title || right) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title ? <div className="text-sm font-bold">{title}</div> : <div />}
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "primary" | "tertiary";
}) {
  const cls =
    tone === "primary"
      ? "bg-[var(--rx-primary)] text-white"
      : tone === "tertiary"
        ? "bg-[var(--rx-tertiary)] text-white"
        : "bg-black/5 text-slate-700";
  return (
    <span className={cn("inline-flex rounded-full px-3 py-1 text-xs", cls)}>
      {children}
    </span>
  );
}

export function InlineLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={cn(
        "font-semibold text-[var(--rx-primary)] hover:underline",
        props.className
      )}
    />
  );
}

