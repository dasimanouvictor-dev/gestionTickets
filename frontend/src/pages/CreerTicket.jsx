import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ajouterTicket } from '../data/tickets'

const vide = { titre: '', categorie: 'Matériel', description: '' }
const champ = 'w-full rounded-lg border border-bordure bg-white px-3 py-3 text-sm'

export default function CreerTicket() {
  const [ticket, setTicket] = useState(vide)
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()

  function modifier(e) {
    setTicket({ ...ticket, [e.target.name]: e.target.value })
    setErreur('')
  }

  function envoyer(e) {
    e.preventDefault()
    if (!ticket.titre.trim() || !ticket.description.trim()) {
      setErreur('Veuillez remplir le titre et/ou la description.')
      return
    }

    // console.log('Ticket à envoyer :', ticket) // l'appel à l'API Java viendra ici
    // navigate('/tickets')
    
    const id = ajouterTicket(ticket)
    navigate('/tickets', { state: { id, message: `Ticket #${id} envoyé` } })

    
  }

  return (
    <>
      <h1 className="mb-6 text-[26px] font-bold">Créer un ticket</h1>

      <form
        onSubmit={envoyer}
        className="flex max-w-[816px] flex-col gap-5 rounded-xl border border-bordure bg-white p-7"
      >
        <label className="flex flex-col gap-2 text-lg font-semibold">
          Titre
          <input
            name="titre"
            value={ticket.titre}
            onChange={modifier}
            placeholder="Ex. : Imprimante bloquée au 2e étage"
            // className={`${champ} font-normal`}
            aria-invalid={Boolean(erreur) && !ticket.titre.trim()}
            className={`${champ} font-normal aria-invalid:border-red-700`}
          />
        </label>

        <label className="flex flex-col gap-2 text-lg font-semibold">
          Catégorie
          <select
            name="categorie"
            value={ticket.categorie}
            onChange={modifier}
            className={`${champ} font-normal`}
          >
            <option>Matériel</option>
            <option>Réseau</option>
            <option>Comptes</option>
            <option>Logiciels</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-lg font-semibold">
          Description
          <textarea
            name="description"
            rows="4"
            value={ticket.description}
            onChange={modifier}
            placeholder="Décrivez le problème : que s'est-il passé, depuis quand, quel impact ?"
            // className={`${champ} font-normal`}
            aria-invalid={Boolean(erreur) && !ticket.description.trim()}
            className={`${champ} font-normal aria-invalid:border-red-700`}
          />
        </label>

        {erreur && <p className="text-sm text-red-700">{erreur}</p>}

        <p className="rounded-lg bg-[#FEF3C7] px-4 py-3 text-[13px] text-[#B45309]">
          La priorité sera définie par le technicien qui recevra votre ticket.
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/tickets')}
            className="cursor-pointer rounded-lg border border-emeraude bg-white px-5 py-3 text-sm font-semibold text-emeraude"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-emeraude px-5 py-3 text-sm font-semibold text-white"
          >
            Envoyer le ticket
          </button>
        </div>
      </form>
    </>
  )
}