import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/ProductApi";
import ProductList from "../components/ProductList";
import { Loader2 } from "lucide-react";

function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["homeData"],
    queryFn: async () => {
      const res = await getProducts();
      return res.data.data;
    },
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to ContextStore
          </h1>
          <p className="text-gray-600 text-lg">
            Discover our amazing collection of products
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-center">
            <h3 className="font-semibold">{error.message}</h3>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
            <h3 className="text-gray-600 text-lg">Loading products...</h3>
          </div>
        )}

        {/* Products */}
        {data && <ProductList products={data} />}
      </div>
    </div>
  );
}

export default Home;
