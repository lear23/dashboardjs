import { FaPowerOff } from "react-icons/fa";
import Logo from "../components/Logo";
import NavLinks from "./NavLinks";



const SideNav = () => {
  return (
    <aside className="w-full flex-none md:w-64 bg-slate-700 flex flex-col">
        {/* Logo arriba */}
        <a href="#" className="mb-2 flex h-20 items-end justify-start bg-slate-900 p-4 md:h-40">
          <Logo />
        </a>

        {/* Contenedor de links con justify-between */}
        <div className="flex flex-col justify-between grow px-2 py-4">
          <NavLinks />

          {/* Links secundarios abajo */}
          <div className="flex flex-col space-y-2">
            <a
              href="/settings"
              className="flex h-12 items-center gap-2 rounded-md bg-slate-500 p-3 text-lg text-white font-bold hover:bg-slate-400"
            >
              <FaPowerOff className="w-6" />
              <p className="hidden md:block">Loggout</p>
            </a>
          </div>
        </div>
      </aside>
  )
}

export default SideNav