// app/products/[id]/page.jsx
import React from "react";

const getProductById = async (id) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/product.json`);
  const products = await res.json();
  return products.find((p) => p.id === parseInt(id));
};

const ProductPage = async ({ params }) => {
  const { id } = params;
  const product = await getProductById(id);

  if (!product) {
    return <p className="text-red-500 font-bold">Product not found!</p>;
  }

  return (
    <div className="flex flex-col md:flex-row items-start gap-8 p-6 md:p-12">
      {/* Left side image */}
      <div className="md:w-1/2">
        <img
          src={product.img}
          alt={product.name}
          className="w-full rounded-lg shadow-md"
        />
      </div>

      {/* Right side content */}
      <div className="md:w-1/2 flex flex-col gap-4">
        <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
        <p className="text-xl font-semibold">{product.price}</p>
        <p className="text-gray-700">{product.description}</p>

        <ul className="list-disc pl-5 space-y-1">
          {product.qualities.map((q, idx) => (
            <li key={idx} className="text-gray-600">{q}</li>
          ))}
        </ul>

        <p className="text-gray-800 font-medium">
          <strong>Source:</strong> {product.source}
        </p>
      </div>
    </div>
  );
};

export default ProductPage;
