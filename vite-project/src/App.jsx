import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1)

  const pageSize = 3;
  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts/pageSize)

  const startPage = (currentPage-1)*pageSize;
  const endPage = startPage + pageSize
  const currentProducts = products.slice(startPage, endPage)
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Product Store</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
          >
            <div className="h-48 flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full object-contain"
              />
            </div>

            <h2 className="text-sm font-semibold line-clamp-2 mb-2">
              {product.title}
            </h2>

            <p className="text-xs text-gray-500 line-clamp-3 mb-4">
              {product.description}
            </p>

            <div className="mt-auto flex items-center justify-between">
              <span className="text-lg font-bold text-green-600">
                ${product.price}
              </span>

              <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-3 pt-5">
        <button className="bg-gray-300 px-3 py-1 rounded cursor-pointer" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>Previous</button>
        {[...Array(noOfPages).keys()].map((number)=>(
          <span className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer" key={number} onClick={() => setCurrentPage(number + 1)}>{number+1}</span>
        ))}
        <button className="bg-gray-300 px-3 py-1 rounded cursor-pointer" onClick={() => setCurrentPage(prev => Math.min(prev + 1, noOfPages))}>Next</button>
      </div>
    </div>
  );
};

export default App;
