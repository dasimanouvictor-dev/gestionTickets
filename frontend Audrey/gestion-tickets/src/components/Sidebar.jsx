import { Link, NavLink } from 'react-router-dom'
import { Ticket, Plus } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-[202px] shrink-0 flex-col bg-[#064E3B] text-white">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 px-4 py-5">
        <div className="h-9 w-9 shrink-0 rounded-xl bg-[#F59E0B]" />

        <span className="text-sm font-semibold leading-tight">
          Gestion
          <br />
          des tickets
        </span>
      </Link>

      {/* Menu */}
      <nav className="mt-3 flex flex-col gap-1 px-3">

        <NavLink
          to="/tickets"
          className={({ isActive }) =>
            `flex items-center gap-2 rounded-lg border-l-2 px-3 py-3 text-sm ${
              isActive
                ? 'border-[#F59E0B] bg-[#047857] text-white'
                : 'border-transparent text-green-100 hover:bg-[#047857]'
            }`
          }
        >
          <Ticket size={17} />
          Mes tickets
        </NavLink>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg px-3 py-3 text-left text-sm text-green-100 hover:bg-[#047857]"
        >
          <Plus size={17} />
          Créer un ticket
        </button>

      </nav>

      {/* Bas de la sidebar */}
      <div className="mt-auto px-4 pb-5 text-xs text-green-100">
        <p>Connecté : Employé</p>
        <button className="mt-1 underline">
          Se déconnecter
        </button>
      </div>

    </aside>
  )
}