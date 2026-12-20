import Image from "next/image";

import { SceneLabel } from "@/components/brand/scene-label";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { partners, partnersCopy, type Partner } from "@/lib/content";

function PartnerLogo({ partner, hidden }: { partner: Partner; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="mx-3 flex shrink-0 items-center justify-center sm:mx-5"
    >
      <div className="relative h-20 w-40 overflow-hidden rounded-2xl bg-white p-3 shadow-sm ring-1 ring-violet-900/5 transition-transform duration-300 hover:-translate-y-1 sm:h-24 sm:w-48">
        <div className="relative size-full">
          <Image
            src={partner.logo}
            alt={hidden ? "" : partner.name}
            fill
            sizes="192px"
            className="object-contain"
          />
        </div>
      </div>
    </figure>
  );
}

export function Partners() {
  const half = Math.ceil(partners.length / 2);
  const firstRow = partners.slice(0, half);
  const secondRow = partners.slice(half);

  return (
    <section aria-labelledby="partners-title" className="relative overflow-hidden bg-mint-100 py-24 sm:py-28">
      <div className="container-page grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <SceneLabel scene="09" className="text-violet-600">
            Partners
          </SceneLabel>
          <h2 id="partners-title" className="mt-6 font-display text-display-md text-ink">
            {partnersCopy.title}
          </h2>
        </div>
        <Reveal className="lg:col-span-6" delay={0.1}>
          <p className="text-ink-soft">{partnersCopy.body}</p>
        </Reveal>
      </div>

      <div className="mt-14 space-y-6">
        <Marquee duration={38}>
          {[...firstRow, ...firstRow].map((partner, i) => (
            <PartnerLogo key={`${partner.name}-${i}`} partner={partner} hidden={i >= firstRow.length} />
          ))}
        </Marquee>
        <Marquee duration={44} reverse>
          {[...secondRow, ...secondRow].map((partner, i) => (
            <PartnerLogo key={`${partner.name}-${i}`} partner={partner} hidden={i >= secondRow.length} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
