import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getActBadgeColor(actShortName: string): string {
  if (actShortName === "IPC") return "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800";
  if (actShortName === "BNS") return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800";
  return "bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
}

export function getRelationshipBadgeColor(type: string): string {
  switch (type) {
    case "equivalent": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    case "modified_equivalent": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
    case "split": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
    case "consolidated": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
    case "new_provision": return "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400";
    case "no_direct_equivalent": return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    default: return "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300";
  }
}

export function getRelationshipLabel(type: string): string {
  switch (type) {
    case "equivalent": return "Equivalent";
    case "modified_equivalent": return "Modified Equivalent";
    case "split": return "Split";
    case "consolidated": return "Consolidated";
    case "new_provision": return "New Provision";
    case "no_direct_equivalent": return "No Direct Equivalent";
    case "related": return "Related";
    default: return type;
  }
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case "beginner": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    case "intermediate": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    case "advanced": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
    default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
  }
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}


