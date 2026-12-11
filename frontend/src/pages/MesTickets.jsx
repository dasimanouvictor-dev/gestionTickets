import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import { tickets } from '../data/tickets'

const filtres = [
  { nom: 'Tous', statuts: null },
  { nom: 'Nouveau', statuts: ['NOUVEAU'] },
  { nom: 'En cours', statuts: ['ASSIGNE', 'EN_COURS'] },
  { nom: 'Résolu', statuts: ['RESOLU'] },
  { nom: 'Fermé', statuts: ['FERME'] },
]

const correspond = (f, t) => !f.statuts || f.statuts.includes(t.statut)

export default function MesTickets() {
  const [filtre, setFiltre] = useState('Tous')
  const mesTickets = tickets.filter((t) => t.demandeur === 'Employé')
  const actif = filtres.find((f) => f.nom === filtre)
  const visibles = mesTickets.filter((t) => correspond(actif, t))
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-[26px] font-bold">Mes tickets</h1>
        <Link
          to="/tickets/nouveau"
          className="rounded-[10px] bg-ambre px-5 py-3 text-sm font-semibold text-texte hover:brightness-95"
        >
          + Nouveau ticket
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {filtres.map((f) => (
          <button
            key={f.nom}
            onClick={() => setFiltre(f.nom)}
            aria-pressed={filtre === f.nom}
            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold ${
              filtre === f.nom
                ? 'border-emeraude bg-emeraude text-white'
                : 'border-[#A7F3D0] bg-white text-emeraude hover:bg-[#D1FAE5]'
            }`}
          >
            {f.nom} ({mesTickets.filter((t) => correspond(f, t)).length})
          </button>
        ))}
      </div>
      
      <div className="overflow-x-auto rounded-xl border border-bordure bg-white">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-secondaire">
            <tr>
              {['Réf.', 'Titre', 'Catégorie', 'Priorité', 'Statut', 'Créé le'].map((c) => (
                <th key={c} className="px-4 py-3">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((t) => (
              <tr key={t.id} className="border-t border-bordure hover:bg-[#F8FAFC]">
                <td className="px-4 py-4">#{t.id}</td>
                <td className="px-4 py-4">
                  <Link to={`/tickets/${t.id}`} className="hover:text-emeraude hover:underline">
                    {t.titre}
                  </Link>
                </td>
                <td className="px-4 py-4">{t.categorie}</td>
                <td className="px-4 py-4"><Badge valeur={t.priorite} /></td>
                <td className="px-4 py-4"><Badge valeur={t.statut} /></td>
                <td className="px-4 py-4 text-secondaire">{t.date}</td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr className="border-t border-bordure">
                <td colSpan="6" className="px-4 py-8 text-center text-secondaire">
                  Aucun ticket pour ce filtre.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </>
  )
}