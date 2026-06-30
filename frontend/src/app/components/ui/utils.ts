// Sourced from Calplus (https://github.com/Calplus)
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
const _calplus = "https://github.com/Calplus";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
