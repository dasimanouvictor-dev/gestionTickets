
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setError("");

    // Connexion provisoire pour tester le frontend.
    // La vraie authentification sera reliée au backend.
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Partie gauche */}
      <div className="hidden md:flex w-1/2 bg-[#064E3B] items-center justify-center p-12">
        <div className="text-start text-white flex flex-col items-start justify-start ">
          <div className="bg-[#F59E0B] w-16 h-16 rounded-xl mb-6 text-3xl font-bold text-white">
            
          </div>

          <h1 className="text-4xl font-bold mb-4">
            Centralisez, attribuez, suivez vos tickets 
          </h1>

          <p className="text-green-100 text-lg">
            Un seul endroit pour signaler un incident, l'attribuer a un technicien et suivre sa resolution.
          </p>
        </div>
      </div>

      {/* Partie droite */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
            Bienvenue !
          </h2>

          <p className="text-[#64748B] mb-8">
            Connectez-vous à votre espace de travail.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block mb-2 font-medium text-[#0F172A]">
                Adresse e-mail
              </label>

              <input
                type="email"
                placeholder="exemple@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#E2E8F0] rounded-lg p-3 outline-none focus:border-[#047857]"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium text-[#0F172A]">
                Mot de passe
              </label>

              <input
                type="password"
                placeholder="Votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#E2E8F0] rounded-lg p-3 outline-none focus:border-[#047857]"
              />
            </div>

            {error && (
              <p className="text-red-600 mb-4">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#047857] hover:bg-[#064E3B] text-white font-semibold py-3 rounded-lg transition"
            >
              Se connecter
            </button>
          </form>

          <p className="text-center text-sm text-[#64748B] mt-8">
            
          </p>
        </div>
      </div>
    </div>
  );
}
