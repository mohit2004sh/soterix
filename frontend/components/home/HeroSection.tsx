
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-8 px-6  md:grid-cols-[1.8fr_0.8fr] lg:px-5">

        {/* Left: Introduction */}
        <div className="py-8">

          <h1 className="max-w-[2000px] text-3xl font-normal leading-[1.12] tracking-tight text-[#22222] md:text-4xl lg:text-[35px]">
            Soterix Medical<sup>®</sup> is the world leader in non-invasive
            neuromodulation and integrated brain monitoring technology.
          </h1>

          <p className="mt-5 text-base leading-[1.55] md:text-lg">
            Advanced clinical and research centers choose Soterix Medical®
            devices and accessories where the highest standards in
            performance are required. Soterix Medical® products stand out
            for their usability, unique features, and precision. Leveraging
            the most advanced scientific understanding, Soterix Medical®
            technology is the standard for neuromodulation clinical trials
            and human performance testing. In the clinical space, Soterix
            Medical solutions distinguish themselves with cutting-edge,
            user-friendly treatments designed for maximum effectiveness.
          </p>

          <p className="mt-4 text-sm italic leading-relaxed text-gray-500">
            Soterix Medical® technologies including but not limited to
            tDCS-Limited Total Energy (LTE) and High Definition-tES
            (HD-tES) is protected by patents, other intellectual property
            rights, patents pending or other intellectual property rights
            pending.
          </p>

        </div>

        {/* Right: Hero Image */}
        <div className="relative mx-auto h-[350px] w-full max-w-[320px] md:h-[350px]">

          <Image
            src="/images/home.png"
            alt="Person wearing a brain monitoring EEG cap"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 35vw"
            className="object-contain object-bottom"
          />

        </div>

      </div>
    </section>
  );
}
