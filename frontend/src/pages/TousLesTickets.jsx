// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import Badge from '../components/Badge'
// import { tickets as donnees } from '../data/tickets'

// const stats = [
//   { valeur: 4, texte: 'Nouveaux', bord: 'border-t-secondaire' },
//   { valeur: 7, texte: 'En cours', bord: 'border-t-emeraude' },
//   { valeur: 3, texte: 'Priorité à définir', bord: 'border-t-ambre' },
//   { valeur: 31, texte: 'Résolus ce mois', bord: 'border-t-emeraude-fonce' },
// ]

// const filtres = {
//   'Tous': () => true,
//   'Non attribués': (t) => !t.technicien,
//   'Priorité à définir': (t) => !t.priorite,
//   'Résolus': (t) => t.statut === 'RESOLU',
// }

// export default function TousLesTickets() {
//   const [tickets, setTickets] = useState(donnees)
//   const [filtre, setFiltre] = useState('Tous')
//   const [choix, setChoix] = useState({})

//   function attribuer(id) {
//     setTickets(tickets.map((t) =>
//       t.id === id ? { ...t, technicien: choix[id], statut: 'ASSIGNE' } : t
//     ))
//   }

//   return (
//     <>
//       <h1 className="mb-6 text-[26px] font-bold">Tous les tickets</h1>

//       <div className="mb-4 grid grid-cols-4 gap-4">
//         {stats.map((s) => (
//           <div key={s.texte} className={`rounded-lg border border-t-[3px] border-bordure bg-white p-4 ${s.bord}`}>
//             <p className="text-2xl font-bold">{s.valeur}</p>
//             <p className="text-xs text-secondaire">{s.texte}</p>
//           </div>
//         ))}
//       </div>

//       <div className="mb-4 flex flex-wrap gap-2">
//         {Object.keys(filtres).map((nom) => (
//           <button
//             key={nom}
//             onClick={() => setFiltre(nom)}
//             className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold ${
//               filtre === nom
//                 ? 'border-emeraude bg-emeraude text-white'
//                 : 'border-[#A7F3D0] bg-white text-emeraude'
//             }`}
//           >
//             {nom}
//           </button>
//         ))}
//       </div>

//       <div className="overflow-x-auto rounded-xl border border-bordure bg-white">
//         <table className="w-full text-left text-sm">
//           <thead className="text-xs uppercase text-secondaire">
//             <tr>
//               {['Réf.', 'Titre', 'Priorité', 'Statut', 'Technicien', 'Action'].map((c) => (
//                 <th key={c} className="px-4 py-3">{c}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {tickets.filter(filtres[filtre]).map((t) => (
//               <tr key={t.id} className="border-t border-bordure">
//                 <td className="px-4 py-4">#{t.id}</td>
//                 <td className="px-4 py-4">
//                   <Link to={`/tickets/${t.id}`} className="hover:underline">{t.titre}</Link>
//                 </td>
//                 <td className="px-4 py-4"><Badge valeur={t.priorite} /></td>
//                 <td className="px-4 py-4"><Badge valeur={t.statut} /></td>
//                 <td className="px-4 py-4">
//                   <select
//                     aria-label={`Technicien du ticket ${t.id}`}
//                     value={choix[t.id] ?? t.technicien}
//                     onChange={(e) => setChoix({ ...choix, [t.id]: e.target.value })}
//                     disabled={Boolean(t.technicien)}
//                     className="rounded-lg border border-bordure bg-white px-2 py-1.5"
//                   >
//                     <option value="">— Choisir —</option>
//                     <option>Technicien A</option>
//                     <option>Technicien B</option>
//                   </select>
//                 </td>
//                 <td className="px-4 py-4">
//                   {!t.technicien && (
//                     <button
//                       onClick={() => attribuer(t.id)}
//                       disabled={!choix[t.id]}
//                       className="cursor-pointer rounded-lg bg-emeraude px-3 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       Attribuer
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   )
// }



import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Badge from '../components/Badge'
import Message from '../components/Message'
import { tickets as donnees, attribuerTicket } from '../data/tickets'

const filtres = {
  'Tous': () => true,
  'Non attribués': (t) => !t.technicien,
  'Priorité à définir': (t) => !t.priorite,
  'Résolus': (t) => t.statut === 'RESOLU',
}

const cartes = [
  { texte: 'Nouveaux', test: (t) => t.statut === 'NOUVEAU', bord: 'border-t-secondaire' },
  { texte: 'En cours', test: (t) => t.statut === 'EN_COURS', bord: 'border-t-emeraude' },
  { texte: 'Priorité à définir', test: filtres['Priorité à définir'], bord: 'border-t-ambre' },
  { texte: 'Résolus', test: filtres['Résolus'], bord: 'border-t-emeraude-fonce' },
]

export default function TousLesTickets() {
  const location = useLocation()
  const navigate = useNavigate()
  const [tickets, setTickets] = useState([...donnees])
  const [filtre, setFiltre] = useState('Tous')
  const [choix, setChoix] = useState({})
  const [message, setMessage] = useState(location.state?.message ?? '')
  const [recent, setRecent] = useState(location.state?.id ?? '')

  // Évite que le message de création réapparaisse après une actualisation
  useEffect(() => {
    if (location.state) navigate(location.pathname, { replace: true, state: null })
  }, [location, navigate])

  function attribuer(id) {
    attribuerTicket(id, choix[id])
    setTickets([...donnees])
    setRecent(id)
    setMessage(`Ticket #${id} attribué à ${choix[id]}`)
  }

  const visibles = tickets.filter(filtres[filtre])

  return (
    <>
      <h1 className="mb-6 text-[26px] font-bold">Tous les tickets</h1>

      <div className="mb-4 grid grid-cols-4 gap-4">
        {cartes.map((c) => (
          <div key={c.texte} className={`rounded-lg border border-t-[3px] border-bordure bg-white p-4 ${c.bord}`}>
            <p className="text-2xl font-bold">{tickets.filter(c.test).length}</p>
            <p className="text-xs text-secondaire">{c.texte}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {Object.keys(filtres).map((nom) => (
          <button
            key={nom}
            onClick={() => setFiltre(nom)}
            aria-pressed={filtre === nom}
            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold ${
              filtre === nom
                ? 'border-emeraude bg-emeraude text-white'
                : 'border-[#A7F3D0] bg-white text-emeraude hover:bg-[#D1FAE5]'
            }`}
          >
            {nom} ({tickets.filter(filtres[nom]).length})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-bordure bg-white">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-secondaire">
            <tr>
              {['Réf.', 'Titre', 'Priorité', 'Statut', 'Technicien', 'Action'].map((c) => (
                <th key={c} className="px-4 py-3">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibles.map((t) => (
              <tr
                key={t.id}
                className={`border-t border-bordure ${recent === t.id ? 'bg-[#FEF3C7]/50' : 'hover:bg-[#F8FAFC]'}`}
              >
                {/* <td className="px-4 py-4">#{t.id}</td> */}
                <td className="px-4 py-4">
                  <Link to={`/tickets/${t.id}`} className="text-emeraude hover:underline">#{t.id}</Link>
                </td>
                <td className="px-4 py-4">
                  <Link to={`/tickets/${t.id}`} className="hover:text-emeraude hover:underline">{t.titre}</Link>
                </td>
                <td className="px-4 py-4"><Badge valeur={t.priorite} /></td>
                <td className="px-4 py-4"><Badge valeur={t.statut} /></td>
                <td className="px-4 py-4">
                  <select
                    aria-label={`Technicien du ticket ${t.id}`}
                    value={t.technicien || choix[t.id] || ''}
                    onChange={(e) => setChoix({ ...choix, [t.id]: e.target.value })}
                    disabled={Boolean(t.technicien)}
                    className="rounded-lg border border-bordure bg-white px-2 py-1.5 disabled:bg-[#F1F5F9]"
                  >
                    <option value="">— Choisir —</option>
                    <option>Technicien A</option>
                    <option>Technicien B</option>
                  </select>
                </td>
                <td className="px-4 py-4">
                  {!t.technicien && (
                    <button
                      onClick={() => attribuer(t.id)}
                      disabled={!choix[t.id]}
                      title={choix[t.id] ? '' : "Choisissez d'abord un technicien"}
                      className="cursor-pointer rounded-lg bg-emeraude px-3 py-2 font-semibold text-white hover:bg-emeraude-fonce disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Attribuer
                    </button>
                  )}
                </td>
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

      <Message texte={message} onFermer={() => setMessage('')} />
    </>
  )
}