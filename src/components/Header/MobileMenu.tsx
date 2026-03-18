
//Client componente, pois temos a interatividade do open
import { NavLinks } from "./NavLinks";

type menuMobileProps = {
    open: boolean,
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}
export const MobileMenu = ({ open, setOpen }: menuMobileProps) => {
  return (
    <>
      <div
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center lg:hidden z-999"
      >
        <button aria-label="Open menu">☰</button>
      </div>

      {/* Menu desktop: escondido no mobile, visível a partir de sm */}
      <nav
        className={`lg:hidden fixed top-0 left-0 w-full h-screen bg-primary flex flex-col items-center justify-center space-y-4 text-[16px] transition-transform duration-500 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavLinks onClick={() => setOpen(false)} />
      </nav>
    </>
  );
};
