import { Menu, X } from "lucide-react";

type Props = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const BurgerButton = ({ isOpen, setIsOpen }: Props) => {
  return (
    <button
      className="flex md:hidden text-slate-700"
      onClick={() => setIsOpen(!isOpen)}
    >
      {isOpen ? <X /> : <Menu />}
    </button>
  );
};

export default BurgerButton;
