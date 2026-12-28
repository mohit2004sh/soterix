
import Link from "next/link";

export default function HeaderActions() {
  return (
    <div className="flex shrink-0 flex-col items-end gap-3">

      {/* Top utility links */}
      <div className="flex items-center gap-3 text-sm text-white">

        <Link
          href="/worldwide"
          className="hover:text-sky-200"
        >
          Worldwide
        </Link>

        <span className="h-5 w-px bg-white/50" />

        <Link
          href="/login"
          className="hover:text-sky-200"
        >
          Login
        </Link>

      </div>

      {/* Utility icons */}
      <div className="flex items-center gap-7">

        {/* Email */}
        <Link
          href="/contact"
          aria-label="Contact us"
          className="text-white hover:text-sky-200"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="m3 7 9 7 9-7" />
          </svg>
        </Link>

        {/* Shopping cart */}
        <Link
          href="/cart"
          aria-label="Shopping cart"
          className="text-white hover:text-sky-200"
        >
          <svg
            width="35"
            height="35"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 3h2l2.5 12h11L21 7H6" />
            <circle cx="9" cy="19" r="1" />
            <circle cx="18" cy="19" r="1" />
          </svg>
        </Link>

        {/* Search */}
        <Link
          href="/search"
          aria-label="Search"
          className="text-white hover:text-sky-200"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            <circle cx="10.5" cy="10.5" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </Link>

      </div>

    </div>
  );
}
