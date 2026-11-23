// Category icons: one in-house lucide stroke set (1.22 is already a
// dependency), replacing the emoji glyphs. Icons inherit currentColor, so a
// wrapper sets the colour; size scales with the wrapper's font size.
import {
  AppWindow,
  Bug,
  Car,
  DoorClosed,
  Hammer,
  Home,
  PaintRoller,
  SprayCan,
  Sprout,
  Stethoscope,
  ThermometerSnowflake,
  Truck,
  TreePine,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  hvac: ThermometerSnowflake,
  plumbing: Wrench,
  roofing: Home,
  landscaping: Sprout,
  electrician: Zap,
  painting: PaintRoller,
  "garage-door": DoorClosed,
  "tree-service": TreePine,
  windows: AppWindow,
  "pest-control": Bug,
  "auto-repair": Car,
  dentist: Stethoscope,
  movers: Truck,
  cleaning: SprayCan,
  pool: Waves,
  handyman: Hammer,
};

// Returns the icon for a category slug, scaled to the wrapper's font size.
export function getCategoryIcon(slug: string): React.ReactNode {
  const Icon = categoryIcons[slug] ?? Hammer;
  return (
    <Icon
      className="inline-block h-[1.5em] w-[1.5em]"
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
