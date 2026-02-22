import { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
} from "lucide-react";
import { GlobalContext } from "../context/GlobalContext";

// ─── Cart Drawer ───────────────────────────────────────────────
function CartDrawer({ isOpen, onClose }) {
  const { cart, totalAmount, totalPrice, dispatch } = useContext(GlobalContext);

  // ESC tugmasi bilan yopish
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Drawer ochiq bo'lganda body scroll o'chirish
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-40 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Savat
              {totalAmount > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-400">
                  ({totalAmount} ta)
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            // Bo'sh savat
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center">
                <ShoppingCart className="w-9 h-9 text-indigo-300" />
              </div>
              <div>
                <p className="text-gray-700 font-medium">Savat bo'sh</p>
                <p className="text-sm text-gray-400 mt-1">
                  Mahsulot qo'shish uchun do'konga qayting
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Do'konga qaytish
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all"
              >
                {/* Rasm */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {item.title}
                  </p>
                  <p className="text-indigo-600 font-semibold text-sm mt-0.5">
                    ${(item.price * item.amount).toFixed(2)}
                  </p>

                  {/* Amount controls */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => {
                        if (item.amount === 1) {
                          dispatch({ type: "DELETE", payload: item.id });
                        } else {
                          dispatch({ type: "DECREASE", payload: item.id });
                        }
                      }}
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-indigo-100 hover:text-indigo-600 flex items-center justify-center transition-colors text-black"
                    >
                      <Minus className="w-3 h-3" />
                    </button>

                    <span className="text-sm font-semibold text-gray-700 w-5 text-center">
                      {item.amount}
                    </span>

                    <button
                      onClick={() =>
                        dispatch({ type: "INCREASE", payload: item.id })
                      }
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-indigo-100 hover:text-indigo-600 flex items-center justify-center transition-colors text-black"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => dispatch({ type: "DELETE", payload: item.id })}
                  className="self-start p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-gray-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer — faqat cart bo'sh bo'lmaganda */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100 space-y-4">
            {/* Jami */}
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">Jami narx</span>
              <span className="text-xl font-bold text-gray-900">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            {/* Checkout tugmasi */}
            <button className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors">
              Buyurtma berish
            </button>

            {/* Savatni tozalash */}
            <button
              onClick={() => dispatch({ type: "CLEAR" })}
              className="w-full py-2.5 text-sm text-gray-400 hover:text-red-500 transition-colors"
            >
              Savatni tozalash
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Navbar ────────────────────────────────────────────────────
function Navbar() {
  const { totalAmount } = useContext(GlobalContext);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors"
            >
              ContextStore
            </Link>

            <nav className="flex items-center gap-8">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-indigo-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-indigo-600"
                      : "text-gray-600 hover:text-gray-900"
                  }`
                }
              >
                Contact
              </NavLink>

              {/* Cart tugmasi */}
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                {totalAmount > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 bg-indigo-600 text-white text-xs font-semibold rounded-full">
                    {totalAmount}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
}

export default Navbar;
