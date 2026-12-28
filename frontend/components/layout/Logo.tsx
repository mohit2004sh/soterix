
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="Soterix Medical homepage"
      className="flex shrink-0 items-center"
    >
      <Image
        src="/images/soterix_final_logo.png"
        alt="Soterix Medical"
        width={150}
        height={60}
        priority
        className="h-auto w-[140px] object-contain"
      />
    </Link>
  );
}
