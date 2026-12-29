import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.replace(/^\/+/, '')}`;
}
