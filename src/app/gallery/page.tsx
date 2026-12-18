import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";

export default function GalleryPage() {
  return (
    <div className="container-page py-16">
      <SectionHeading
        eyebrow="Optional gallery"
        title="3D portrait gallery"
        description="A stylized 3D-rendered version of the edited hero portrait. The main portfolio pages still use the edited photos."
      />

      <div className="mt-10 mx-auto max-w-sm">
        <Reveal>
          <TiltCard>
            <figure className="card overflow-hidden p-2.5 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.95)]">
              <div className="relative overflow-hidden rounded-xl bg-[#06100f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/gallery/hero-3d.webp"
                  alt="3D-rendered portrait of Isaac Seth Ihiga in a dark hoodie against a dark teal background"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 pt-16">
                  <figcaption>
                    <p className="text-sm font-semibold text-white">Hero portrait</p>
                    <p className="text-[11px] text-slate-300">
                      Stylized 3D render of the studio hero portrait.
                    </p>
                  </figcaption>
                </div>
              </div>
            </figure>
          </TiltCard>
        </Reveal>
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