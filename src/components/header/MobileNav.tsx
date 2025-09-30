import { links } from "./Links";

const MobileNav = () => {
  return (
    <div className="grid md:hidden border-t border-slate-200 px-2 pt-2 pb-3 gap-1">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="px-3 py-2 rounded-md text-sm font-medium"
        >
          {link.name}
        </a>
      ))}
    </div>
  );
};

export default MobileNav;
