// import { NavLink } from 'react-router-dom'

// const liens = [
//   { to: '/mes-tickets', texte: 'Mes tickets' },
//   { to: '/tickets', texte: 'Tous les tickets' },
//   { to: '/tickets/nouveau', texte: 'Créer un ticket' },
//   //{ to: '/tickets/112', texte: 'Détail ticket 112' },
// ]

// export default function Sidebar() {
//   return (
//     <aside className="w-60 shrink-0 bg-emeraude-fonce px-3 py-7">
//       <div className="mb-8 flex items-center gap-3 px-2">
//         <span className="h-8 w-8 rounded-lg bg-ambre" />
//         <span className="font-bold leading-tight text-white">
//           Gestion<br />des tickets
//         </span>
//       </div>

//       <nav className="flex flex-col gap-1">
//         {liens.map((lien) => (
//           <NavLink
//             key={lien.to}
//             to={lien.to}
//             end
//             className={({ isActive }) =>
//               `rounded-[10px] border-l-[3px] px-4 py-3 text-sm font-semibold ${
//                 isActive
//                   ? 'border-ambre bg-[#065F46] text-white'
//                   : 'border-transparent text-[#D1FAE5]'
//               }`
//             }
//           >
//             {lien.texte}
//           </NavLink>
//         ))}
//       </nav>
//     </aside>
//   )
// }



import { NavLink, useNavigate } from 'react-router-dom'
import { roleActuel, fermerSession } from '../data/session'

const menus = {
  'Employé': [
    { to: '/mes-tickets', texte: 'Mes tickets' },
    { to: '/tickets/nouveau', texte: 'Créer un ticket' },
  ],
  'Administrateur': [
    { to: '/tickets', texte: 'Tous les tickets' },
  ],
  'Technicien': [
    { to: '/tickets/112', texte: 'Tickets attribués' },
  ],
}

export default function Sidebar() {
  const role = roleActuel()
  const liens = menus[role] ?? []
  const navigate = useNavigate()

  function deconnecter() {
    fermerSession()
    navigate('/connexion')
  }

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col self-start bg-emeraude-fonce px-3 py-7">
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="h-8 w-8 rounded-lg bg-ambre" />
        <span className="font-bold leading-tight text-white">
          Gestion<br />des tickets
        </span>
      </div>

      <nav className="flex flex-col gap-1">
        {liens.map((lien) => (
          <NavLink
            key={lien.to}
            to={lien.to}
            end
            className={({ isActive }) =>
              `rounded-[10px] border-l-[3px] px-4 py-3 text-sm font-semibold ${
                isActive
                  ? 'border-ambre bg-[#065F46] text-white'
                  : 'border-transparent text-[#D1FAE5]'
              }`
            }
          >
            {lien.texte}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-2 text-[13px] text-[#A7F3D0]">
        <p>Connecté : {role ?? 'non connecté'}</p>
        <button onClick={deconnecter} className="cursor-pointer text-[#D1FAE5] underline">
          Se déconnecter
        </button>
      </div>
    </aside>
  )
}