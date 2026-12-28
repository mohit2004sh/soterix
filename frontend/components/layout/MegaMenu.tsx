
import Link from "next/link";
import type { NavigationMenu } from "@/data/navigation";

interface MegaMenuProps {
  menu: NavigationMenu;
  onNavigate: () => void;
}

export default function MegaMenu({
  menu,
  onNavigate,
}: MegaMenuProps) {
  return (
    <div className="absolute left-0 top-full z-50 w-full border-t border-border bg-white shadow-lg">

      <div className="container-site py-8">

        <div className="mb-5">
          <h2 className="text-xl font-semibold text-primary">
            {menu.label}
          </h2>

          <p className="mt-1 text-sm text-muted">
            Explore our {menu.label.toLowerCase()} solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">

          {menu.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="rounded-md border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-surface hover:text-accent"
            >
              {item.label}
            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}
