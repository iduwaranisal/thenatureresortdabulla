import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const preview = [
  {
    src: "/images/046_717026910.jpg",
    alt: "The courtyard garden at The Nature Resort",
    label: "The garden",
    span: "col-span-2 md:row-span-2",
    ratio: "aspect-[16/10] md:aspect-auto",
  },
  {
    src: "/images/097_717027401.jpg",
    alt: "Deluxe room with green curtains",
    label: "Garden rooms",
    span: "",
    ratio: "aspect-square md:aspect-auto",
  },
  {
    src: "/images/039_717026627.jpg",
    alt: "Home-cooked breakfast",
    label: "Breakfast",
    span: "",
    ratio: "aspect-square md:aspect-auto",
  },
  {
    src: "/images/001_717026989.jpg",
    alt: "The pavilion at night",
    label: "Evenings",
    span: "col-span-2 md:row-span-2",
    ratio: "aspect-[16/10] md:aspect-auto",
  },
  {
    src: "/images/053_717026730.jpg",
    alt: "A wooden tray with tea served in the garden",
    label: "Tea, slow",
    span: "",
    ratio: "aspect-square md:aspect-auto",
  },
  {
    src: "/images/023_717026230.jpg",
    alt: "Two woven chairs by a green-curtained veranda window",
    label: "Veranda calm",
    span: "",
    ratio: "aspect-square md:aspect-auto",
  },
];

export function GalleryPreview() {
  return (
    <div className="grid grid-cols-2 gap-3 md:h-[620px] md:grid-cols-4 md:grid-rows-3">
      {preview.map((item) => (
        <Link
          key={item.src}
          href="/gallery"
          className={`group relative overflow-hidden rounded-2xl bg-mist ${item.span} ${item.ratio}`}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover transition duration-[1.1s] ease-out-expo group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent opacity-60 transition group-hover:opacity-90" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
            <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-cream">
              {item.label}
            </span>
            <span className="flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-cream/15 text-cream opacity-0 backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
