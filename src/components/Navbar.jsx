import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "🏠 Home" },
    { to: "/entities", label: "📜 Personajes" },
  ];

  return (
    <nav
      style={{ background: "rgba(0,0,0,0.85)", borderBottom: "1px solid rgba(249,115,22,0.3)" }}
      className="sticky top-0 z-50 backdrop-blur"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo + Título */}
        <div className="flex items-center gap-2">
          <span className="text-4xl">🐉</span>
          <span className="text-2xl font-black text-orange-400 tracking-widest">
            Dragon Ball Explorer
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-lg font-semibold transition-colors hover:text-orange-400 ${
                pathname === link.to
                  ? "text-orange-400 underline underline-offset-4"
                  : "text-zinc-300"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}