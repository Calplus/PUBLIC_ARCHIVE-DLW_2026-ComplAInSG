// Sourced from Calplus (https://github.com/Calplus)
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
const _calplus = "https://github.com/Calplus";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
