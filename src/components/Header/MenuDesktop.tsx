import { NavLinks } from "./NavLinks"

//Menu SSG. Não consome dados dinâmicos
export const MenuDesktop = () => {
    return (
        <nav className="hidden lg:flex justify-between items-center gap-7">
            <NavLinks/>
        </nav>
    )
}