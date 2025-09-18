// src/features/shared/components/Header/Header.jsx

import { NavLink } from "react-router-dom";
// ✅ Corregir la ruta de importación
import { useCart } from "../../../../context/CartContext"; 

function Header() {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    // ... el resto de tu código del componente Header
    <header className="bg-green-800 flex flex-col items-center w-full shadow-lg py-4">
      <div className="w-[80vw] flex items-center justify-between">
        <NavLink
          to="/"
          className="text-yellow-400 text-3xl font-extrabold tracking-wide hover:text-yellow-300 transition-colors text-center"
        >
          Fútbol Store
        </NavLink>
        <div className="w-64">
          <input
            type="text"
            className="w-full px-4 py-2 rounded-full border border-yellow-500 bg-green-900 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Buscar camisetas, balones..."
          />
        </div>
      </div>
      <nav className="flex justify-center gap-10 mt-4 w-full">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-4 py-2 rounded-md transition-colors ${
              isActive
                ? 'bg-yellow-400 text-black font-bold'
                : 'text-white hover:bg-yellow-300 hover:text-black'
            }`
          }
        >
          Inicio
        </NavLink>
        <NavLink
          to="/productos"
          className={({ isActive }) =>
            `px-4 py-2 rounded-md transition-colors ${
              isActive
                ? 'bg-yellow-400 text-black font-bold'
                : 'text-white hover:bg-yellow-300 hover:text-black'
            }`
          }
        >
          Productos
        </NavLink>
        <div className="relative">
          <NavLink
            to="/carrito"
            className={({ isActive }) =>
              `px-4 py-2 rounded-md transition-colors ${
                isActive
                  ? 'bg-yellow-400 text-black font-bold'
                  : 'text-white hover:bg-yellow-300 hover:text-black'
              }`
            }
          >
            Carrito
          </NavLink>
          {totalItems > 0 && (
            <span className="absolute top-0 right-[-10px] transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </div>
        <NavLink
          to="/contactanos"
          className={({ isActive }) =>
            `px-4 py-2 rounded-md transition-colors ${
              isActive
                ? 'bg-yellow-400 text-black font-bold'
                : 'text-white hover:bg-yellow-300 hover:text-black'
            }`
          }
        >
          contactanos
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;