import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";

const portraits = [
  {
    src: "/images/gallery/hero-3d.webp",
    title: "Hero portrait",
    caption: "Stylized 3D render of the studio hero portrait.",
    alt: "3D-rendered portrait of Isaac Seth Ihiga in a dark hoodie against a dark teal background",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/gallery/about-3d.webp",
    title: "About portrait",
    caption: "Stylized 3D render of the smiling portrait.",
    alt: "3D-rendered smiling portrait of Isaac Seth Ihiga in a dark hoodie against a dark teal background",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/gallery/contact-3d.webp",
    title: "Contact portrait",
    caption: "Stylized 3D render of the contact portrait.",
    alt: "3D-rendered neutral portrait of Isaac Seth Ihiga in a dark hoodie against a dark teal background",
    ratio: "aspect-square",
  },
  {
    src: "/images/gallery/avatar-3d.webp",
    title: "Profile portrait",
    caption: "Stylized 3D render of the profile avatar.",
    alt: "3D-rendered headshot of Isaac Seth Ihiga in a dark hoodie against a dark teal background",
    ratio: "aspect-square",
  },
];

export default function GalleryPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Optional gallery"
        title="3D portrait gallery"
        description="Stylized 3D-rendered versions of the edited portraits. The main portfolio pages still use the edited photos."
      />

      <div className="mt-10 grid items-start gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-5xl">
        {portraits.map((item, i) => (
          <Reveal key={item.src} delay={i * 0.06}>
            <TiltCard>
              <figure className="card overflow-hidden p-2.5 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.95)]">
                <div className="relative overflow-hidden rounded-xl bg-[#06100f]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    className={`w-full object-cover ${item.ratio}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-16">
                    <figcaption>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-300">{item.caption}</p>
                    </figcaption>
                  </div>
                </div>
              </figure>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/about" className="btn-ghost !py-2 !text-xs">
            <ArrowLeft size={14} /> Back to About
          </Link>
          <Link href="/contact" className="btn-primary !py-2 !text-xs">
            Contact me
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
