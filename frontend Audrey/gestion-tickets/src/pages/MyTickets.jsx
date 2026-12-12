import { useState } from 'react'
import { Plus, Search } from 'lucide-react'

const tickets = [
  {
    ref: '#112',
    title: 'Imprimante bloquée au 2e étage',
    category: 'Matériel',
    priority: 'Haute',
    status: 'En cours',
    date: '24 nov.'
  },
  {
    ref: '#109',
    title: 'Accès VPN impossible à domicile',
    category: 'Réseau',
    priority: 'Critique',
    status: 'Assigné',
    date: '23 nov.'
  },
  {
    ref: '#104',
    title: 'Demande d’un second écran',
    category: 'Matériel',
    priority: 'Basse',
    status: 'Nouveau',
    date: '21 nov.'
  },
  {
    ref: '#098',
    title: 'Mot de passe de messagerie oublié',
    category: 'Comptes',
    priority: 'Moyenne',
    status: 'Résolu',
    date: '18 nov.'
  },
  {
    ref: '#091',
    title: 'Installation d’un logiciel de dessin',
    category: 'Logiciels',
    priority: 'Basse',
    status: 'Fermé',
    date: '12 nov.'
  }
]

const filters = [
  'Tous',
  'Nouveau',
  'En cours',
  'Résolu',
  'Fermé'
]

function getPriorityStyle(priority) {
  const styles = {
    Critique: 'bg-amber-400 text-slate-900',
    Haute: 'bg-amber-100 text-amber-900',
    Moyenne: 'bg-emerald-100 text-emerald-800',
    Basse: 'bg-slate-100 text-slate-600'
  }

  return styles[priority]
}

function getStatusStyle(status) {
  const styles = {
    'En cours': 'bg-emerald-100 text-emerald-800',
    Assigné: 'bg-amber-100 text-amber-800',
    Nouveau: 'bg-slate-200 text-slate-700',
    Résolu: 'bg-emerald-700 text-white',
    Fermé: 'bg-slate-700 text-white'
  }

  return styles[status]
}

export default function MyTickets() {

  const [activeFilter, setActiveFilter] = useState('Tous')
  const [search, setSearch] = useState('')

  const filteredTickets = tickets.filter((ticket) => {

    const matchesStatus =
      activeFilter === 'Tous' ||
      ticket.status === activeFilter

    const matchesSearch =
      ticket.title.toLowerCase().includes(search.toLowerCase()) ||
      ticket.ref.toLowerCase().includes(search.toLowerCase()) ||
      ticket.category.toLowerCase().includes(search.toLowerCase())

    return matchesStatus && matchesSearch
  })

  return (
    <div className="mx-auto max-w-7xl">

      {/* En-tête */}
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4">

        <h1 className="text-2xl font-bold text-[#0F172A]">
          Mes tickets
        </h1>

        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-3 text-sm font-semibold text-[#0F172A] hover:bg-amber-500"
        >
          <Plus size={17} />
          Nouveau ticket
        </button>

      </header>

      {/* Filtres */}
      <div className="mb-4 flex flex-wrap gap-2">

        {filters.map((filter) => (

          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              activeFilter === filter
                ? 'border-[#047857] bg-[#047857] text-white'
                : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#047857]'
            }`}
          >
            {filter}
          </button>

        ))}

      </div>

      {/* Recherche */}
      <div className="mb-4 flex max-w-sm items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2">

        <Search size={18} className="text-[#64748B]" />

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un ticket..."
          className="w-full bg-transparent text-sm outline-none"
        />

      </div>

      {/* Tableau */}
      <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px] text-left text-sm">

            <thead className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">

              <tr>
                <th className="px-4 py-4">Réf.</th>
                <th className="px-4 py-4">Titre</th>
                <th className="px-4 py-4">Catégorie</th>
                <th className="px-4 py-4">Priorité</th>
                <th className="px-4 py-4">Statut</th>
                <th className="px-4 py-4">Créé le</th>
              </tr>

            </thead>

            <tbody>

              {filteredTickets.map((ticket) => (

                <tr
                  key={ticket.ref}
                  className="border-t border-[#E2E8F0] hover:bg-slate-50"
                >

                  <td className="px-4 py-4 font-medium">
                    {ticket.ref}
                  </td>

                  <td className="px-4 py-4">
                    {ticket.title}
                  </td>

                  <td className="px-4 py-4">
                    {ticket.category}
                  </td>

                  <td className="px-4 py-4">

                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getPriorityStyle(ticket.priority)}`}>
                      {ticket.priority.toUpperCase()}
                    </span>

                  </td>

                  <td className="px-4 py-4">

                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusStyle(ticket.status)}`}>
                      {ticket.status.toUpperCase().replace(' ', '_')}
                    </span>

                  </td>

                  <td className="px-4 py-4">
                    {ticket.date}
                  </td>

                </tr>

              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-4 py-10 text-center text-[#64748B]">
                    Aucun ticket trouvé.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="border-t border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B]">
          {filteredTickets.length} ticket(s) affiché(s)
        </div>

      </div>

    </div>
  )
}