import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "../assets/logo_memorizasaude.png";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Fecha menu quando muda a rota
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => navigate("/")} // navegação programática
        >
          <img src={Logo} alt="Memoriza Saúde" className="h-10 w-auto" />
          <h1 className="font-bold text-lg">{title}</h1>
        </div>

        {/* Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded focus:ring-2 focus:ring-indigo-500"
        >
          ☰
        </button>

        {/* Links */}
        <nav
          className={`${
            menuOpen ? "block" : "hidden"
          } md:flex gap-4 text-gray-700`}
        >
          <button onClick={() => navigate("/")}>Início</button>
          <button onClick={() => navigate("/contato")}>Contato</button>
          <button onClick={() => navigate("/detalhe/123")}>
            Detalhe (id=123)
          </button>
        </nav>
      </div>
    </header>
  );
}