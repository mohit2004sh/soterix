
import Link from "next/link";

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

const navigationItems = [
  { label: "Research", href: "/research" },
  { label: "Clinical", href: "/clinical" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "About", href: "/about" },
];

export default function Navigation({
  mobile = false,
  onNavigate,
}: NavigationProps) {
  return (
    <nav aria-label="Main navigation">

      <ul
        className={
          mobile
            ? "flex flex-col gap-1"
            : "flex items-center gap-6 xl:gap-10"
        }
      >

        {navigationItems.map((item) => (
          <li key={item.href}>

            <Link
              href={item.href}
              onClick={onNavigate}
              className={
                mobile
                  ? "block rounded-md px-4 py-3 text-base font-semibold text-white hover:bg-white/10"
                  : "whitespace-nowrap text-base font-semibold text-white transition-colors hover:text-sky-200"
              }
            >
              {item.label}
            </Link>

          </li>
        ))}

      </ul>

    </nav>
  );
}
