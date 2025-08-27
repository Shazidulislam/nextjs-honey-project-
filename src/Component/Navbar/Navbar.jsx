import Link from "next/link";
import React from "react";
import Boundary from "../Boundary/Boundary";

const Navbar = () => {
  return (
    <nav className="py-4 space-x-6">
      <Boundary>
        <Link href={"/"}>Home</Link>
        <Link href={"/"}>Product</Link>
        <Link href={"/"}>Home</Link>
      </Boundary>
    </nav>
  );
};

export default Navbar;
