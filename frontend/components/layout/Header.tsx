
import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="relative z-50 w-full bg-[#0D4F86]">

      <div className="mx-auto w-full max-w-[1400px] px-10">

        <div className="flex h-20 items-center justify-between">

          {/* Logo + Navigation */}
          <div className="flex items-center gap-12">
            <Logo />
            <Navigation />
          </div>

          {/* Right Actions */}
          <HeaderActions />

        </div>

      </div>

    </header>
  );
}
