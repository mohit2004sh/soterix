
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-white">

      <div className="
        mx-auto
        max-h-[500px]
        grid
        w-full
        max-w-[1300px]
        grid-cols-1
        items-center
        gap-5
        px-2
        py-8
        sm:px-8
        md:px-10
        lg:grid-cols-[1.8fr_0.8fr]
        lg:gap-8
        lg:py-10
      ">

        {/* Left: Introduction */}
        <div className="py-4 lg:py-8">

          <h1 className="
            max-w-[1050px]
            max-h-[200px]
            text-left
            !text-[40px]
            !font-normal
            leading-[1.18]
            tracking-tight
            text-[#222222]
            !sm:text-[36px]
            !md:text-[40px]
            !lg:text-[48px]
          ">
            Soterix Medical<sup>®</sup> is the world leader in non-invasive
            neuromodulation and integrated brain monitoring technology.
          </h1>

          <p className="
            mt-6
            text-left
            text-[15px]
            leading-[1.65]
            !text-[#222222]
            sm:text-base
            lg:mt-10
            lg:text-lg
          ">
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

          <p className="
            mt-4
            text-left
            text-xs
            italic
            leading-relaxed
            text-gray-500
            sm:text-sm
          ">
            Soterix Medical® technologies including but not limited to
            tDCS-Limited Total Energy (LTE) and High Definition-tES
            (HD-tES) is protected by patents, other intellectual property
            rights, patents pending or other intellectual property rights
            pending.
          </p>

        </div>
        

        {/* Right: Hero Image */}
        <div className="
          relative
          mx-auto
          !h-[435px]
          w-full
          max-w-[300px]
          sm:h-[350px]
          sm:max-w-[380px]
          lg:h-[450px]
          lg:max-w-[420px]
        ">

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
