import Link from "next/link";
import { FaHome, FaFileInvoice, FaUsers } from "react-icons/fa";
import { twMerge } from 'tailwind-merge'


const links = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: FaHome
    },
       {
        name: "Invoices",
        href: "/dashboard/invoices",
        icon: FaFileInvoice
    },
       {
        name: "Customers",
        href: "/dashboard/customers",
        icon: FaUsers
    },
]


const NavLinks = () => {
  return (   
        
          <div className="flex flex-col space-y-2">
            {links.map(x => {
                const LinIcon = x.icon
                return <Link
                key={x.name}
                href={x.href}
                className={twMerge('flex h-12 items-center gap-2 rounded-md text-lg text-white font-bold  p-3 hover:bg-slate-500', 'p-3 bg-slate-700')}
                // className="flex h-12 items-center gap-2 rounded-md bg-slate-500 p-3 text-lg text-white font-bold hover:bg-slate-400"
                >
                <LinIcon className="w-6" />
                <p className="hidden md:block">{x.name}</p>
                </Link>

                })}
          </div>    
  )
}

export default NavLinks