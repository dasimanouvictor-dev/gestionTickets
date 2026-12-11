import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ouvrirSession } from '../data/session'

// Comptes de démonstration, à remplacer plus tard par l'API Java
const comptes = [
  { email: 'employe@entreprise.com', motDePasse: 'employe123', role: 'Employé', vue: '/mes-tickets' },
  { email: 'admin@entreprise.com', motDePasse: 'admin123', role: 'Administrateur', vue: '/tickets' },
  { email: 'technicien@entreprise.com', motDePasse: 'tech123', role: 'Technicien', vue: '/tickets/112' },
]

export default function Connexion() {
    const [champs, setChamps] = useState({ email: '', motDePasse: '' })


    const [erreur, setErreur] = useState('')
    const navigate = useNavigate()

    function modifier(e) {
        setChamps({ ...champs, [e.target.name]: e.target.value })
        setErreur('')
    }

    function envoyer(e) {
        e.preventDefault()

        if (!champs.email.trim() || !champs.motDePasse) {
        setErreur('Veuillez saisir votre adresse email et votre mot de passe.')
        return
        }

        const compte = comptes.find(
        (c) => c.email === champs.email.trim().toLowerCase() && c.motDePasse === champs.motDePasse
        )

        if (!compte) {
        setErreur('Adresse email ou mot de passe incorrect.')
        return
        }

        ouvrirSession(compte.role)

        navigate(compte.vue)
    }
    
   return (
    <div className="grid min-h-screen bg-white text-texte md:grid-cols-[1.2fr_1fr]">
        <section className="flex flex-col justify-center gap-6 bg-[#065F46] p-10 text-white">
            <span className="h-8 w-8 rounded-lg bg-ambre" />
            <p className="max-w-sm text-2xl font-bold leading-snug">
                Centralisez, attribuez, suivez vos tickets.
            </p>
            <p className="max-w-xs text-xs leading-5 text-[#D1FAE5]">
                Un seul endroit pour signaler un incident, l'attribuer à un technicien et suivre sa résolution.
            </p>
        </section>

        <section className="flex flex-col justify-center p-10">
            <form onSubmit={envoyer} noValidate className="mx-auto flex w-full max-w-sm flex-col gap-4">
                <h1 className="text-lg font-bold">Connexion</h1>

                <label className="flex flex-col gap-1.5 text-xs font-semibold">
                    Adresse email
                    <input
                    type="email"
                    name="email"
                    value={champs.email}
                    onChange={modifier}
                    autoComplete="username"
                    placeholder="prenom.nom@entreprise.com"
                    className="rounded-lg border border-bordure px-4 py-3 text-sm font-normal"
                    />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-semibold">
                    Mot de passe
                    <input
                    type="password"
                    name="motDePasse"
                    value={champs.motDePasse}
                    onChange={modifier}
                    autoComplete="current-password"
                    className="rounded-lg border border-bordure px-4 py-3 text-sm font-normal"
                    />
                </label>
                
                {erreur && (
                    <p role="alert" className="rounded-lg bg-[#FEE2E2] px-4 py-3 text-xs text-[#B91C1C]">
                    {erreur}
                    </p>
                )}

                <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#065F46] px-4 py-3 text-sm font-semibold text-white hover:bg-emeraude-fonce"
                >
                    Se connecter
                </button>

                <p className="text-center text-xs text-secondaire">
                    Compte oublié ou désactivé ? Contactez l'administrateur.
                </p>
            </form>
        </section>
    </div>
  )
}