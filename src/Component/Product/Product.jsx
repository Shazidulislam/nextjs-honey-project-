import React from "react";
import Boundary from "../Boundary/Boundary";

const products = [
  {
    id: 1,
    name: "Pure Natural Honey",
    price: "$25 / 500g",
    img: "https://i.pinimg.com/1200x/61/04/be/6104be81511ad4298d018a16ed3f3da5.jpg",
    description:
      "Collected fresh from natural hives, this honey is raw, unprocessed, and packed with nutrients.",
    qualities: [
      "100% Pure & Organic",
      "Rich in Antioxidants",
      "Boosts Immunity",
      "Natural Energy Source",
      "No Added Sugar or Preservatives",
    ],
    source: "Collected from Sundarbans, Bangladesh",
  },
  {
    id: 2,
    name: "Mustard Flower Honey",
    price: "$20 / 500g",
    img: "https://i.pinimg.com/1200x/d3/f7/b5/d3f7b5ccdede3e1179d7d669157b03f3.jpg",
    description:
      "Harvested from mustard fields, this honey has a mild taste and is highly nutritious.",
    qualities: [
      "Rich in Minerals & Vitamins",
      "Natural Remedy for Cough & Cold",
      "Helps Digestion",
      "Energy Booster",
    ],
    source: "Collected from Rajshahi Mustard Fields, Bangladesh",
  },
  {
    id: 3,
    name: "Litchi Flower Honey",
    price: "$22 / 500g",
    img: "https://i.pinimg.com/1200x/80/a8/15/80a815d3667bb37ebc20a8321bf0c98e.jpg",
    description:
      "Extracted during litchi bloom season, this honey has a light golden color with fruity sweetness.",
    qualities: [
      "Unique Fruity Flavor",
      "Boosts Energy",
      "Improves Digestion",
      "Rich in Antioxidants",
    ],
    source: "Collected from Dinajpur Litchi Gardens, Bangladesh",
  },
  {
    id: 4,
    name: "Black Seed Honey",
    price: "$28 / 500g",
    img: "https://i.pinimg.com/736x/30/39/83/30398301bd767f23f03f92527a865acb.jpg",
    description:
      "Infused with black seed essence, this honey combines the power of Nigella seeds with natural sweetness.",
    qualities: [
      "Strengthens Immune System",
      "Supports Heart Health",
      "Natural Anti-inflammatory",
      "Boosts Memory & Focus",
    ],
    source: "Collected from Mymensingh, Bangladesh",
  },
];

export default function Product() {
  return (
    <Boundary>
      <div className="min-h-screen py-10">
        <h2 className="text-4xl font-medium text-center pb-10">Best Products</h2>
        <div className="flex justify-between  gap-4">
          {products?.map((honey) => {
            return (
              <div key={honey?.id} className="w-64 p-3 border border-gray-300">
                <img src={honey?.img} alt="" />
                <div className="text-start pt-6">
                    <p className="text-xl">{honey?.name}</p>
                     <p className="pt-2">TK:{honey?.price}</p>  
                      <button className="px-6 py-3 my-4 cursor-pointer bg-amber-400  text-white rounded">Purchase Now</button>   
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Boundary>
  );
}
