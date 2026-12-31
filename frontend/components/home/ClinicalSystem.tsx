
import Image from "next/image";
import Link from "next/link";

const ClinicalLinks = [
  {
    label: "Depression tDCS-LTE",
    href: "/clincal/Depression",
  },
  {
    label: "IontoDC",
    href: "/clincal/IontoDC",
  },
  {
    label: "PainX TENS",
    href: "/clincal/PainX TENS",
  },
  {
    label: "SPRY TMS",
    href: "/clincal/SPRY TMS",
  },
];

export default function ClinicalSystem() {
  return (
    <section className="bg-[#fffff]">

      <div className="mx-auto grid max-w-[1350px] grid-cols-1 gap-8 px-6 py-7 md:grid-cols-[1.4fr_0.9fr_0.8fr] lg:gap-9 lg:px-10">

        {/* Column 1: Research Introduction */}
        <div>

          <div className="bg-[#fda041] px-5 py-2">
            <h2 className="text-3xl font-normal !text-white md:text-4xl">
              Clinical System
            </h2>
          </div>

          <p className="mt-5 px-4 text-sm leading-[1.5] text-[#333333]">
            Soterix Medical® is committed to providing patients and physicians with the most advanced, 
            user-friendly, and effective neuromodulation treatments. Our clinical tDCS platforms are the 
            only systems incorporating the latest, most robust technology. Unique electrode and head-
            gear snap-in technology make consistent and comfortable stimulation “a snap” for patients
            and caregivers.Our TENS solutions incorporate the widest pulse width for deeper pain 
            relief. Our clinical TMS solution is the most ergonomic and portable in its class. 
          </p>

          <div className="mt-6 text-center">
            <Link
              href="/Clinical"
              className="inline-block rounded bg-[#e6a74a] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#245F89]"
            >
              See All
            </Link>
          </div>

        </div>

        {/* Column 2: Clinical Links */}
        <div className="flex flex-col gap-3 pt-1">

          {ClinicalLinks.map((item) => (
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
            src="/images/Clinical_doctor.png"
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
