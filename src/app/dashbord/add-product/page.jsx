"use client";

import Boundary from "@/Component/Boundary/Boundary";
// import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AddProduct() {
//   const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [netwight, setNetwight] = useState("");
  const [productImg, setProductImg] = useState("");
  const [loading, setLoading] = useState(false);

 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const productInfo = { name, description, price: Number(price),netwight,productImg }

    if(productInfo){
      toast.success("Product Add Successfully!")
      e.target.reset()
    }

    // const res = await fetch(`${import.meta.env.NEXT_PUBLIC_API_URL}/api/items`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(productInfo),
    // });

    // console.log(res)

    // if (res.ok) {
    //   toast.success("Product added successfully!");
    //   setName("");
    //   setDescription("");
    //   setPrice("");
    // } else {
    //   toast.error("Failed to add product!");
    // }

    // setLoading(false);
  };

  return (
    <Boundary>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Add New Product</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Product Name"
            className="border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="url"
            placeholder="Product Img"
            className="border p-2 rounded"
            value={productImg}
            onChange={(e) => setProductImg(e.target.value)}
            required
          />
          
          <input
            type="number"
            placeholder="Price"
            className="border p-2 rounded"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="net Wait"
            className="border p-2 rounded"
            value={netwight}
            onChange={(e) => setNetwight(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            className="border p-2 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-amber-400 cursor-pointer text-white py-2 rounded hover:bg-amber-500-700"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </Boundary>
  );
}
