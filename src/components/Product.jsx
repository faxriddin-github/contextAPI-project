import { ShoppingBasket, Plus, Minus } from "lucide-react";
import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function Product({ product }) {
  const { dispatch, cart } = useContext(GlobalContext);
  const itemInCart = cart.find((item) => item.id === product.id);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square bg-gray-50 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
        <div className="absolute top-4 right-4 bg-indigo-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          ${product.price}
        </div>
      </div>

      <div className="p-5 space-y-4">
        <h3 className="text-gray-900 font-semibold text-base leading-tight line-clamp-2 min-h-12">
          {product.title}
        </h3>

        {!itemInCart && (
          <button
            onClick={() =>
              dispatch({
                type: "ADD_TO_CART",
                payload: { ...product, amount: 1 },
              })
            }
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 active:scale-95 transition-all font-semibold shadow-md hover:shadow-lg"
          >
            <ShoppingBasket className="w-5 h-5" />
            Add to Cart
          </button>
        )}
        {itemInCart && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  if (itemInCart.amount > 1) {
                    dispatch({ type: "DECREASE", payload: product.id });
                  } else {
                    dispatch({ type: "DELETE", payload: product.id });
                  }
                }}
                className="flex-1 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 active:scale-95 transition-all"
              >
                <Minus className="w-5 h-5 text-gray-700" />
              </button>
              <div className="w-16 h-11 flex items-center justify-center bg-indigo-50 rounded-xl">
                <span className="text-xl font-bold text-indigo-600">
                  {itemInCart.amount}
                </span>
              </div>
              <button
                onClick={() =>
                  dispatch({ type: "INCREASE", payload: product.id })
                }
                className="flex-1 h-11 flex items-center justify-center bg-gray-100 rounded-xl hover:bg-gray-200 active:scale-95 transition-all"
              >
                <Plus className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Product;
