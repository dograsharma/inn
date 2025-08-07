import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "₹"): string {
  if (amount >= 10000000) {
    return `${currency}${(amount / 10000000).toFixed(1)} Cr`;
  } else if (amount >= 100000) {
    return `${currency}${(amount / 100000).toFixed(1)} L`;
  } else if (amount >= 1000) {
    return `${currency}${(amount / 1000).toFixed(1)} K`;
  }
  return `${currency}${amount.toFixed(0)}`;
}

export function formatPercentage(value: number): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
}

export function calculateGrowth(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}