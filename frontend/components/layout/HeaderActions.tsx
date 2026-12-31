import image from "next/image";
import Link from "next/link";

export default function HeaderActions() {
  return (
    <div className="flex flex-col items-start gap-4 lg:items-end">

      {/* Top links */}
      <div className="flex items-center gap-3 text-sm text-white">

        <Link href="/worldwide" className="hover:text-sky-200">
          Worldwide
        </Link>

        <span className="h-5 w-px bg-white/50" />

        <Link href="/login" className="hover:text-sky-200">
          Login
        </Link>

      </div>

      {/* Icons */}
      <div className="flex items-center gap-7">

        <Link
          href="http://localhost:3000/research/support/contact"
          aria-label="Contact us"
          className="text-white hover:text-sky-200"
        >
          <svg width="29" height="29" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="m3 7 9 7 9-7" />
          </svg>
        </Link>

        <Link
          href="/cart"
          aria-label="Shopping cart"
          className="text-white hover:text-sky-200"
        >
          <svg width="32" height="32" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3h2l2.5 12h11L21 7H6" />
            <circle cx="9" cy="19" r="1" />
            <circle cx="18" cy="19" r="1" />
          </svg>
        </Link>

        <Link
          href="/search"
          aria-label="Search"
          className="text-white hover:text-sky-200"
        >
          <svg width="30" height="30" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </Link>

      </div>

    </div>
  );
}
