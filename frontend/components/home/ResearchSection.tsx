
import Image from "next/image";
import Link from "next/link";

const researchLinks = [
  {
    label: "1x1 tDCS/tES Platforms",
    href: "/research/1x1",
  },
  {
    label: "HD tDCS/tES",
    href: "/research/hd-tdcs",
  },
  {
    label: "Temporal Interference Stimulation",
    href: "/research/temporal-interference",
  },
  {
    label: "Hybrid tES+EEG",
    href: "/research/hybrid-tes-eeg",
  },
  {
    label: "TMS",
    href: "/research/tms",
  },
  {
    label: "tFUS",
    href: "/research/tfus",
  },
  {
    label:"Multimodal Solutions",
    href:"/multimodal/solution"
  }
];

export default function ResearchSection() {
  return (
    <section className="bg-[#EEEEEE]">

      <div className="mx-auto grid max-w-[1350px] grid-cols-1 gap-8 px-6 py-7 md:grid-cols-[1.4fr_0.9fr_0.8fr] lg:gap-9 lg:px-10">

        {/* Column 1: Research Introduction */}
        <div>

          <div className="bg-[#367FB0] px-5 py-2">
            <h2 className="text-3xl font-normal !text-white md:text-4xl">
              Research Systems
            </h2>
          </div>

          <p className="mt-5 px-4 text-sm leading-[1.5] text-[#333333]">
            Soterix Medical® was founded to support the science of
            non-invasive electrical stimulation. Building on deep
            expertise in stimulation technologies, Soterix Medical
            has since expanded its offerings to TMS and tFUS, and
            synergistic monitoring technologies. From exclusive
            High-Definition systems, Neurotargeting planning software,
            high power TMS, to a fully integrated tFUS solution,
            researchers choose Soterix Medical® when stimulation
            quality cannot be compromised.
          </p>

          <div className="mt-6 text-center">
            <Link
              href="/research"
              className="inline-block rounded bg-[#367FB0] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#245F89]"
            >
              Explore Research Systems
            </Link>
          </div>

        </div>

        {/* Column 2: Research Links */}
        <div className="flex flex-col gap-3 pt-1">

          {researchLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-2 text-base text-[#397DA8] transition-colors hover:text-[#174D78] md:text-lg"
            >
              <span>{item.label}</span>

              <span className="text-2xl transition-transform group-hover:translate-x-1">
                ›
              </span>
            </Link>
          ))}

        </div>

        {/* Column 3: Product Image */}
        <div className="relative mx-auto min-h-[300px] w-full max-w-[380px]">

          <Image
            src="/images/research-head.jpg"
            alt="Research neuromodulation electrode head model"
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain"
          />

        </div>

      </div>

    </section>
  );
}
