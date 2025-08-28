import Boundary from "@/Component/Boundary/Boundary";
import Link from "next/link";
import React from "react";

const Page = async () => {
  // Base URL for dev & production
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  // Fetch from public folder
  const res = await fetch(`${baseUrl}/product.json`);
  const products = await res.json();
  console.log(products);
  return (
    <Boundary>
      <div style={{ padding: "20px" }}>
        <h1 className="text-4xl font-thin text-center">All Honey Is Here</h1>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.map((honey) => {
            return (
              <div key={honey?.id} className="w-64 p-3  border border-gray-300">
                <img src={honey?.img} alt="" />
                <div className="text-start pt-6">
                  <p className="text-xl">{honey?.name}</p>
                  <p className="pt-4">TK:{honey?.price}</p>

                  <Link href={`/products/${honey?.id}`}>
                    <button className="px-6 py-3  cursor-pointer bg-amber-400  text-white rounded">Deatils</button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Boundary>
  );
};

export default Page;
