import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const TopButtonsResponsive = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Dashboard" },
    { to: "/exchanges", label: "Exchanges" },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-30 border-b border-gray-100 bg-white/70 backdrop-blur-md shadow-md">
        <div className="flex items-center justify-between p-4">
          <h2 className="text-xl font-bold text-blue-700">Crypto Currency</h2>

          <div className="hidden md:flex gap-4">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-blue-800 text-white shadow-md"
                      : "bg-blue-100 text-blue-800 hover:bg-blue-200 hover:text-blue-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <button
            className="md:hidden p-2 rounded-md hover:bg-blue-100 transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="fa-solid fa-bars text-xl text-blue-800"></i>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-2 p-4 border-t border-gray-100 bg-white/70 backdrop-blur-md">
            {links.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-blue-800 text-white shadow-md"
                      : "bg-blue-100 text-blue-800 hover:bg-blue-200 hover:text-blue-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="pt-16"></div>
    </>
  );
};

export default TopButtonsResponsive;
