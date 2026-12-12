import { Link } from 'react-router-dom'
import {
  Ticket,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus
} from 'lucide-react'

const recentTickets = [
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
  }
]

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm text-[#64748B]">{title}</p>

        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold">
        {value}
      </p>

    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl">

      <header className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Accueil
          </h1>

          <p className="mt-1 text-sm text-[#64748B]">
            Bienvenue dans votre espace de gestion des tickets.
          </p>
        </div>

        <Link
          to="/tickets"
          className="flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-3 text-sm font-semibold text-[#0F172A] hover:bg-amber-500"
        >
          <Plus size={18} />
          Nouveau ticket
        </Link>

      </header>

      {/* Statistiques */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total de mes tickets"
          value="5"
          icon={Ticket}
          color="bg-emerald-50 text-[#047857]"
        />

        <StatCard
          title="Nouveaux"
          value="1"
          icon={AlertCircle}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="En cours"
          value="1"
          icon={Clock}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Résolus"
          value="1"
          icon={CheckCircle}
          color="bg-emerald-50 text-emerald-600"
        />

      </section>

      {/* Tickets récents */}
      <section className="mt-8 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">

        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">

          <h2 className="font-semibold">
            Tickets récents
          </h2>

          <Link
            to="/tickets"
            className="text-sm font-medium text-[#047857] hover:underline"
          >
            Voir tous mes tickets
          </Link>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase text-[#64748B]">
              <tr>
                <th className="px-5 py-4">Réf.</th>
                <th className="px-5 py-4">Titre</th>
                <th className="px-5 py-4">Catégorie</th>
                <th className="px-5 py-4">Priorité</th>
                <th className="px-5 py-4">Statut</th>
                <th className="px-5 py-4">Créé le</th>
              </tr>
            </thead>

            <tbody>
              {recentTickets.map((ticket) => (
                <tr
                  key={ticket.ref}
                  className="border-t border-[#E2E8F0] hover:bg-slate-50"
                >
                  <td className="px-5 py-4">{ticket.ref}</td>
                  <td className="px-5 py-4">{ticket.title}</td>
                  <td className="px-5 py-4">{ticket.category}</td>
                  <td className="px-5 py-4">{ticket.priority}</td>
                  <td className="px-5 py-4">{ticket.status}</td>
                  <td className="px-5 py-4">{ticket.date}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </section>

    </div>
  )
}