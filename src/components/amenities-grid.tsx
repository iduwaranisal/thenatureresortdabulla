import {
  BellRing,
  Bike,
  CarFront,
  Coffee,
  ConciergeBell,
  PawPrint,
  Plane,
  Trees,
  type LucideIcon,
} from "lucide-react";
import { amenities } from "@/data/site";

const icons: Record<string, LucideIcon> = {
  trees: Trees,
  coffee: Coffee,
  parking: CarFront,
  plane: Plane,
  bike: Bike,
  concierge: ConciergeBell,
  paw: PawPrint,
  service: BellRing,
};

export function AmenitiesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-forest/10 bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
      {amenities.map((item) => {
        const Icon = icons[item.icon] ?? Trees;
        return (
          <div
            key={item.title}
            className="group bg-cream p-7 transition-colors duration-500 hover:bg-mist/80"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-cream text-forest transition duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
              <Icon size={19} strokeWidth={1.4} />
            </span>
            <h3 className="mt-6 font-display text-lg tracking-[-0.01em] text-forest">
              {item.title}
            </h3>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-ink/55">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}
