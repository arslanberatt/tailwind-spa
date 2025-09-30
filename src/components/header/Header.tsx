import Logo from "./Logo";
import Links from "./Links";
import BurgerButton from "./BurgerButton";
import MobileNav from "./MobileNav";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="bg-white shadow-lg top-0 z-10 sticky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Logo />
          <Links />
          <BurgerButton isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
        {isOpen && <MobileNav />}
      </div>
    </header>
  );
};

export default Header;
