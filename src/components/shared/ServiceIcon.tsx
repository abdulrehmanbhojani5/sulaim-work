import {
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/data/services";

const iconMap: Record<Service["icon"], LucideIcon> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  smile: Smile,
  tooth: Smile,
  heart: HeartPulse,
  scan: ScanLine,
  wrench: Wrench,
  star: Star,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: Service["icon"];
  className?: string;
}) {
  const Icon = iconMap[name] ?? Smile;
  return <Icon className={className} aria-hidden />;
}
