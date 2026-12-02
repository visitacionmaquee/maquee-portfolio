import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function detectDeviceType(userAgent: string): "Mobile" | "Tablet" | "Desktop" {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/.test(ua)) {
    return "Tablet";
  }
  if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/.test(ua)) {
    return "Mobile";
  }
  return "Desktop";
}
