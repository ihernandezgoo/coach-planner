import {
  BandageIcon,
  BookOpenIcon,
  CircleCheckIcon,
  CircleXIcon,
  StethoscopeIcon,
  ThermometerIcon,
  type LucideIcon,
} from "lucide-react";
import type { EstadoJugador } from "@/lib/types";

// Los emojis (ESTADO_EMOJI) se quedan para el texto exportado; en la interfaz se usan estos iconos
export const ESTADO_STYLES: Record<EstadoJugador, { Icon: LucideIcon; bar: string; chip: string; text: string }> = {
  etorri_da: {
    Icon: CircleCheckIcon,
    bar: "bg-emerald-500",
    chip: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  falta: {
    Icon: CircleXIcon,
    bar: "bg-rose-500",
    chip: "bg-rose-500/12 text-rose-700 dark:text-rose-300",
    text: "text-rose-600 dark:text-rose-400",
  },
  lesioa: {
    Icon: BandageIcon,
    bar: "bg-amber-500",
    chip: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    text: "text-amber-600 dark:text-amber-400",
  },
  gaixo: {
    Icon: ThermometerIcon,
    bar: "bg-orange-500",
    chip: "bg-orange-500/15 text-orange-800 dark:text-orange-300",
    text: "text-orange-600 dark:text-orange-400",
  },
  medikua: {
    Icon: StethoscopeIcon,
    bar: "bg-violet-500",
    chip: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
    text: "text-violet-600 dark:text-violet-400",
  },
  ikasten: {
    Icon: BookOpenIcon,
    bar: "bg-sky-500",
    chip: "bg-sky-500/12 text-sky-700 dark:text-sky-300",
    text: "text-sky-600 dark:text-sky-400",
  },
};
