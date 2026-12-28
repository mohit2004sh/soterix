
import Link from "next/link";

const navigationItems = [
  {
    label: "Research",
    href: "/research",
  },
  {
    label: "Clinical",
    href: "/clinical",
  },
  {
    label: "Newsroom",
    href: "/newsroom",
  },
  {
    label: "About",
    href: "/about",
  },

];


export default function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-10">

        {navigationItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="whitespace-nowrap text-base font-semibold text-white transition-colors hover:text-sky-200"
            >
              {item.label}
            </Link>
          </li>
        ))}

      </ul>
    </nav>
  );
}
