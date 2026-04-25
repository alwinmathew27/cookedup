// // src/app/products/page.tsx
// "use client";
// import React, { useEffect, useState } from "react";

// interface Product {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   unit: string;
//   image: string;
//   category: string;
// }

// const ProductsPage = () => {
//   const [products, setProducts] = useState<Product[]>([]);

//   useEffect(() => {
//     fetch("/data/items.json")
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-4">Products</h1>
//       <div className="grid grid-cols-3 gap-6">
//         {products.map((product) => (
//           <div
//             key={product.id}
//             className="border p-4 rounded-lg shadow hover:shadow-lg transition"
//           >
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-48 object-cover rounded"
//             />
//             <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
//             <p className="text-sm text-gray-600">{product.description}</p>
//             <p className="text-md font-bold mt-2">₹{product.price} / {product.unit}</p>
//             {/* <button className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
//               Add to Cart
//             </button> */}
//             <div>
//                     <a
//                       href="https://www.amazon.in/Tata-Sampann-Shahi-Mirchi-Cartons/dp/B0886X52T6/ref=sr_1_6?dib=..."
//                       target="_blank"
//                       rel="noopener noreferrer"
//                     >
//                       <button className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
//                         Add to Cart
//                       </button>
//                     </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;

"use client";
import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  link: string;
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/data/items.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to load products:", err));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-xl shadow hover:shadow-lg transition duration-300 bg-white"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-md"
            />
            <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
            <p className="text-sm text-gray-600 mt-1">{product.description}</p>
            <p className="text-md font-bold mt-2 text-green-700">
              ₹{product.price} / {product.unit}
            </p>

            {product.link ? (
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
                  Add to Cart
                </button>
              </a>
            ) : (
              <button
                className="mt-4 w-full bg-gray-400 text-white px-4 py-2 rounded cursor-not-allowed"
                disabled
              >
                Coming Soon
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;

