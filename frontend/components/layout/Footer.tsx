
import Link from "next/link";
import Image from "next/image";

const researchLinks = [
  "1x1 Platforms",
  "HD Platforms",
  "Remote/mini-CT",
  "Galvanic Vestibular",
  "tDCS",
  "Software",
  "Multimodal Solutions",
  "Functional Near Infrared Spectroscopy",
  "Temporal Interference Stimulation (TI)",
  "TMS",
  "Neuronavigation",
  "Mobile EEG",
  "Pre-Clinical",
  "Support",
  "News Room",
];

const clinicalLinks = [
  "Depression LTE™",
  "PainX® tDCS",
  "PainX® TENS",
  "IontoDC™",
  "SPRY™ TMS",
];

const newsroomLinks = [
  "Press",
  "Events",
  "Twitter",
  "Newsletter",
  "Clinical trials",
  "Publications",
  "Webinars",
  "Images",
];

const footerLinks = [
  "About us",
  "Privacy Statement",
  "FCOI",
  "Contact",
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/soterixmedical/?hl=en",
    image: "/images/footer/instagram-logo.png",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Soterix-Medical-Inc/100083610600703/#",
    image: "/images/footer/facebook-black.png",
  },
  {
    name: "X",
    href: "https://x.com/soterixmedical",
    image: "/images/footer/twitter.png",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCAglVs1fNouJ-Q0HMwenPVA",
    image: "/images/footer/youtube.png",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/soterix-medical",
    image: "/images/footer/linkedin.png",
  },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-base font-medium text-[#333333]">
        {title}
      </h3>

      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link}>
            <Link
              href="#"
              className="text-sm text-[#5185A9] transition-colors hover:text-[#174F7D] hover:underline sm:text-base"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#DDDDDD]">

      <div className="mx-auto max-w-[1300px] max-h-[550px] px-8">

        {/* Top Section: Description and Social Media */}
        <div className="flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm leading-relaxed !text-black sm:text-base">
            Soterix Medical® is the world leader in non-invasive
            neuromodulation and integrated brain monitoring technology.
          </p>

          {/* Social Media Images */}
          <div className="flex shrink-0 items-center gap-5 sm:gap-7">

            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:-translate-y-1"
              >
                <Image
                  src={social.image}
                  alt={social.name}
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </a>
            ))}

          </div>
        </div>

        {/* Divider */}
        <div className="my-6 h-px w-full bg-[#999999]" />

        {/* Main Footer Navigation */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-12">

          {/* Research Systems */}
          <div>
            <h3 className="mb-3 text-base font-medium text-[#333333]">
              Research Systems
            </h3>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-8">

              {researchLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="text-sm text-[#5185A9] transition-colors hover:text-[#174F7D] hover:underline sm:text-base"
                >
                  {link}
                </Link>
              ))}

            </div>
          </div>

          {/* Clinical Systems */}
          <FooterColumn
            title="Clinical Systems"
            links={clinicalLinks}
          />

          {/* Newsroom */}
          <FooterColumn
            title="Newsroom"
            links={newsroomLinks}
          />

        </div>

        {/* Bottom Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-y-3 text-sm">

          {footerLinks.map((link, index) => (
            <Link
              key={link}
              href="#"
              className={`px-4 text-[#5185A9] transition-colors hover:text-[#174F7D] hover:underline ${
                index !== footerLinks.length - 1
                  ? "border-r border-[#999999]"
                  : ""
              }`}
            >
              {link}
            </Link>
          ))}

        </div>

        {/* Copyright */}
        <div className="mt-5 text-center text-sm text-[#333333] sm:text-base">
          © 2026 Soterix Medical® Inc. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
