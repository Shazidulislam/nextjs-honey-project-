import Link from "next/link";
import React from "react";
import Boundary from "../Boundary/Boundary";

const Navbar = () => {
  return (
    // <nav className="py-4 space-x-6">
    //   <Boundary>
    //     <h1 className="text-2xl font-medium">Sweet Nectar</h1>
    //     <ul>
    //       <Link href={"/"}>Home</Link>
    //       <Link href={"/"}>Product</Link>
    //       <Link href={"/"}>Home</Link>
    //     </ul>
    //   </Boundary>
    // </nav>
    <nav className="    " style={{  backgroundImage: 'url("https://i.pinimg.com/1200x/18/5a/d0/185ad0b1229a4c1e8a8e3ea999a618e4.jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center"}}>
    <Boundary>
      <header className="p-4">
        <div className="container flex justify-between items-center h-16 mx-auto">
         <h1 className="text-3xl font-medium  text-amber-500">Sweet Nectar</h1>
          <ul className="space-x-6 hidden md:block ">
                <Link href={"/"}>Home</Link>
                <Link href={"/products"}>Products</Link>
                <Link href={"/dashbord/add-product"}>Add Product</Link>

          </ul>
          <div className="items-center flex-shrink-0 hidden lg:flex">
            <button className="self-center px-8 py-3 rounded ">Sign in</button>
            <button className="self-center px-8 py-3 font-semibold rounded    bg-amber-400    text-gray-50">
              Sign up
            </button>
          </div>
          <button className="p-4 lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6    text-gray-800"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>
        </div>
      </header>
    </Boundary>
    </nav>
  );
};

export default Navbar;
