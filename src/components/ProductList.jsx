import Product from "./Product";
import { Trash2 } from "lucide-react";
import { useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

function ProductList({ products }) {
  const { dispatch, totalPrice } = useContext(GlobalContext);
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm mb-1">Shopping Cart</p>
            <p className="text-2xl font-bold text-gray-900">
              Total: <span className="text-indigo-600">${totalPrice}</span>
            </p>
          </div>
          <button
            onClick={() => dispatch({type : "CLEAR"})}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Clear Cart
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => {
          return <Product key={product.id} product={product} />;
        })}
      </div>
    </div>
  );
}

export default ProductList;
