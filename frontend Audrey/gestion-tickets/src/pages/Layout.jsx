
import { NavLink, Outlet, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();

  const deconnecter = () => {
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">

      {/* BARRE LATERALE */}
      <aside className="w-[250px] min-h-screen bg-[#0A4A2E] text-white flex flex-col justify-between p-5">

        {/* LOGO */}
        <div>
          <div className="flex items-center gap-3 mb-10">

            <div className="bg-orange-500 w-10 h-10 rounded-lg"></div>

            <h1 className="font-bold text-lg">
              Gestion des tickets
            </h1>

          </div>

          {/* MENU */}
          <nav className="flex flex-col gap-3">

            <NavLink
              to="/tickets"
              className={({ isActive }) =>
                `p-3 rounded-lg ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-200 hover:bg-white/10"
                }`
              }
            >
              Mes tickets
            </NavLink>

            <NavLink
              to="/tickets/nouveau"
              className={({ isActive }) =>
                `p-3 rounded-lg ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-200 hover:bg-white/10"
                }`
              }
            >
              Créer un ticket
            </NavLink>

          </nav>
        </div>

        {/* BAS DE LA SIDEBAR */}
        <div className="border-t border-white/20 pt-5">

          <p className="text-sm text-gray-300 mb-3">
            Connecté : Employé
          </p>

          <button
            onClick={deconnecter}
            className="w-full text-left p-3 rounded-lg hover:bg-white/10"
          >
            Se déconnecter
          </button>

        </div>

      </aside>

      {/* CONTENU DE LA PAGE */}
      <main className="flex-1 bg-gray-50 p-6">
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;
