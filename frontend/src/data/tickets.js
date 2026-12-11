// Données fictives, à remplacer plus tard par l'API Java
export const tickets = [
  { id: '112', titre: 'Imprimante bloquée au 2e étage', priorite: 'HAUTE', statut: 'EN_COURS', technicien: 'Technicien A', description: "Le bac papier est vide et le message d'erreur persiste après redémarrage. L'impression est impossible pour toute l'équipe comptable.",
    commentaires: [
      { auteur: 'Employé (demandeur)', date: '24 nov., 08:40', texte: "L'erreur s'affiche depuis ce matin 8 h." },
      { auteur: 'Technicien', date: '24 nov., 10:15', texte: 'Pièce de rechange commandée, remplacement prévu cet après-midi.' },
    ],
    categorie: 'Matériel', demandeur: 'Employé', date: '24 nov. 2026'
  },
  { id: '109', titre: 'Accès VPN impossible à domicile', priorite: null, statut: 'ASSIGNE', technicien: 'Technicien B', categorie: 'Réseau', demandeur: 'Employé', date: '23 nov. 2026' },
  { id: '104', titre: "Demande d'un second écran", priorite: null, statut: 'NOUVEAU', technicien: '', categorie: 'Matériel', demandeur: 'Employé', date: '21 nov. 2026' },
  { id: '115', titre: 'Écran noir au démarrage du poste 14', priorite: null, statut: 'NOUVEAU', technicien: '', categorie: 'Matériel', demandeur: 'Autre employé', date: '25 nov. 2026' },
  { id: '098', titre: 'Mot de passe de messagerie oublié', priorite: 'MOYENNE', statut: 'RESOLU', technicien: 'Technicien A', categorie: 'Comptes', demandeur: 'Employé', date: '18 nov. 2026' },
  { id: '091', titre: "Installation d'un logiciel de dessin", priorite: 'BASSE', statut: 'FERME', technicien: 'Technicien A', categorie: 'Logiciels', demandeur: 'Employé', date: '12 nov. 2026' },
]



// export function ajouterTicket(titre) {
//   const id = String(Math.max(...tickets.map((t) => Number(t.id))) + 1)
//   tickets.unshift({ id, titre, priorite: null, statut: 'NOUVEAU', technicien: '' })
//   return id
// }

export function ajouterTicket({ titre, categorie, description }) {
  const id = String(Math.max(...tickets.map((t) => Number(t.id))) + 1)
  const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
  tickets.unshift({
    id,
    titre: titre.trim(),
    description: description.trim(),
    categorie,
    priorite: null,
    statut: 'NOUVEAU',
    technicien: '',
    demandeur: 'Employé',
    date,
  })
  return id
}

export function attribuerTicket(id, technicien) {
  const i = tickets.findIndex((t) => t.id === id)
  tickets[i] = { ...tickets[i], technicien, statut: 'ASSIGNE' }
}

export const chercherTicket = (id) => tickets.find((t) => t.id === id)

//Ajout dun commentaire daté
export function ajouterCommentaire(id, texte) {
  const ticket = chercherTicket(id)
  const date = new Date().toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  ticket.commentaires = [...(ticket.commentaires ?? []), { auteur: 'Technicien', date, texte }]
}

//elle modifie seulement les propriétés indiquées, par exemple la priorité.
export function modifierTicket(id, changements) {
  Object.assign(chercherTicket(id), changements)
}




/*

  // Données fictives, à remplacer plus tard par l'API Java
  const base = (id, titre, priorite, statut, technicien, categorie, date) => ({
    id, titre, priorite, statut, technicien, categorie, date,
    demandeur: 'Employé', description: '', commentaires: [],
  })

  export const tickets = [
    {
      ...base('112', 'Imprimante bloquée au 2e étage', 'HAUTE', 'EN_COURS', 'Technicien A', 'Matériel', '24 nov. 2026'),
      description: "Le bac papier est vide et le message d'erreur persiste après redémarrage. L'impression est impossible pour toute l'équipe comptable.",
      commentaires: [
        { auteur: 'Employé (demandeur)', date: '24 nov., 08:40', texte: "L'erreur s'affiche depuis ce matin 8 h." },
        { auteur: 'Technicien', date: '24 nov., 10:15', texte: 'Pièce de rechange commandée, remplacement prévu cet après-midi.' },
      ],
    },
    base('109', 'Accès VPN impossible à domicile', null, 'ASSIGNE', 'Technicien B', 'Réseau', '23 nov. 2026'),
    base('104', "Demande d'un second écran", null, 'NOUVEAU', '', 'Matériel', '21 nov. 2026'),
    base('115', 'Écran noir au démarrage du poste 14', null, 'NOUVEAU', '', 'Matériel', '25 nov. 2026'),
    base('098', 'Mot de passe de messagerie oublié', 'MOYENNE', 'RESOLU', 'Technicien A', 'Comptes', '18 nov. 2026'),
  ]

  ok export const chercherTicket = (id) => tickets.find((t) => t.id === id)

  export function modifierTicket(id, changements) {
    const i = tickets.findIndex((t) => t.id === id)
    tickets[i] = { ...tickets[i], ...changements }
  }

  export function attribuerTicket(id, technicien) {
    modifierTicket(id, { technicien, statut: 'ASSIGNE' })
  }

  export function ajouterTicket({ titre, categorie, description }) {
    const id = String(Math.max(...tickets.map((t) => Number(t.id))) + 1)
    const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
    tickets.unshift({
      ...base(id, titre.trim(), null, 'NOUVEAU', '', categorie, date),
      description: description.trim(),
    })
    return id
  }

*/