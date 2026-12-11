import { useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import { useState } from 'react'
import Message from '../components/Message'
import { chercherTicket, ajouterCommentaire, modifierTicket } from '../data/tickets'

// Fixer l'ordre des statuts
const etapes = ['NOUVEAU', 'ASSIGNE', 'EN_COURS', 'RESOLU', 'FERME']

export default function DetailTicket() {
  const { id } = useParams()
  const [saisie, setSaisie] = useState('')
  const [message, setMessage] = useState('')
  const [choix, setChoix] = useState(null)
  const ticket = chercherTicket(id)

  if (!ticket) return <p>Ticket introuvable.</p>

  //Donner la position du statut
  const actuelle = etapes.indexOf(ticket.statut)

  //Prevoir les tickets sans commentaires
  const commentaires = ticket.commentaires ?? []

  function envoyer(e) {
    e.preventDefault()
    if (!saisie.trim()) return
    ajouterCommentaire(id, saisie.trim())
    setSaisie('')
    setMessage('Commentaire ajouté')
  }

  //enregistrer sert aux trois actions et affiche toujours une confirmation.
  //termine évite de résoudre deux fois un ticket
  const priorite = choix ?? ticket.priorite ?? ''
  const termine = ticket.statut === 'RESOLU' || ticket.statut === 'FERME'

  function enregistrer(changements, texte) {
    modifierTicket(id, changements)
    setChoix(null)
    setMessage(texte)
  }

  // return <h1 className="text-[26px] font-bold">Ticket #{ticket.id} : {ticket.titre}</h1>

  return (
    <>
      <h1 className="mb-6 text-[26px] font-bold">Ticket #{ticket.id}</h1>

      <div className="flex flex-wrap items-start gap-4">

        <section className="max-w-[640px] rounded-xl border border-bordure bg-white p-5">
          <div className="flex gap-2">
            <Badge valeur={ticket.priorite} />
            <Badge valeur={ticket.statut} />
          </div>

          <h2 className="mt-3 text-lg font-bold">{ticket.titre}</h2>


          {/* Progression du statut */}
          <ol className="my-5 flex justify-between">
            {etapes.map((etape, i) => (
              <li
                key={etape}
                aria-current={i === actuelle ? 'step' : undefined}
                className="flex flex-col items-center gap-1 text-[11px] font-semibold"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    i < actuelle
                      ? 'bg-emeraude text-white'
                      : i === actuelle
                        ? 'bg-ambre text-white'
                        : 'bg-bordure text-secondaire'
                  }`}
                >
                  {i < actuelle ? '✓' : i + 1}
                </span>
                {etape}
              </li>
            ))}
          </ol>

          <p className="mt-4 text-sm leading-6">
            {ticket.description || 'Aucune description.'}
          </p>

          <h3 className="mb-3 mt-6 border-b border-bordure pb-2 font-bold">
            Commentaires ({commentaires.length})
          </h3>

          {commentaires.length === 0 && (
            <p className="text-sm text-secondaire">Aucun commentaire pour le moment.</p>
          )}

          {commentaires.map((c, i) => (
            <div key={i} className="mb-4 text-sm">
              <p><strong>{c.auteur}</strong> <span className="text-secondaire">· {c.date}</span></p>
              <p className="mt-1">{c.texte}</p>
            </div>
          ))}

          <form onSubmit={envoyer} className="mt-3 flex gap-2">
            <input
              aria-label="Ajouter un commentaire"
              placeholder="Ajouter un commentaire"
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
              className="w-full rounded-lg border border-bordure px-3 py-2 text-sm"
            />
            <button
              disabled={!saisie.trim()}
              className="cursor-pointer rounded-lg bg-emeraude px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Envoyer
            </button>
          </form>

        </section>

        <aside className="flex w-60 flex-col gap-4 rounded-xl border border-bordure bg-white p-4">
          <h2 className="font-bold">Actions</h2>

          {/* 1. Priorité */}
          <div className="flex flex-col gap-2 rounded-lg bg-[#FEF3C7] p-3">
            <label htmlFor="priorite" className="text-sm font-semibold">Définir la priorité</label>
            <select
              id="priorite"
              value={priorite}
              onChange={(e) => setChoix(e.target.value)}
              className="rounded-lg border border-bordure bg-white px-3 py-2 text-sm"
            >
              <option value="" disabled>— Choisir —</option>
              <option value="HAUTE">Haute</option>
              <option value="MOYENNE">Moyenne</option>
              <option value="BASSE">Basse</option>
            </select>
            <button
              onClick={() => enregistrer({ priorite }, `Priorité enregistrée : ${priorite}`)}
              disabled={!priorite || priorite === ticket.priorite}
              className="cursor-pointer rounded-lg bg-ambre px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enregistrer la priorité
            </button>
          </div>

          {/* 2. Statut */}
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Changer le statut
            <select
              value={ticket.statut}
              onChange={(e) => enregistrer({ statut: e.target.value }, `Statut changé : ${e.target.value}`)}
              className="rounded-lg border border-bordure bg-white px-3 py-2 font-normal"
            >
              {etapes.map((etape) => <option key={etape}>{etape}</option>)}
            </select>
          </label>

          {/* 3. Résolution */}
          <button
            onClick={() => enregistrer({ statut: 'RESOLU' }, 'Statut changé : RESOLU')}
            disabled={termine}
            className="cursor-pointer rounded-lg bg-emeraude px-3 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {termine ? 'Ticket déjà résolu' : 'Marquer comme résolu'}
          </button>

          {/* Informations */}
          <div className="text-sm leading-7">
            <p>Demandeur : <strong>{ticket.demandeur ?? 'Non renseigné'}</strong></p>
            <p>Catégorie : {ticket.categorie ?? 'Non renseignée'}</p>
            <p>Créé le : {ticket.date ?? 'Non renseigné'}</p>
          </div>
        </aside>
      </div>

      <Message texte={message} onFermer={() => setMessage('')} />


    </>
  )

}