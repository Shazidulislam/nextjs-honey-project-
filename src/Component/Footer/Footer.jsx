import React from "react";
import Boundary from "../Boundary/Boundary";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="min-h-[200px]">
      <Boundary>
        <footer className="py-6 dark:bg-gray-100 dark:text-gray-900">
          <div className="container px-6 mx-auto space-y-6 divide-y dark:divide-gray-600 md:space-y-12 divide-opacity-50">
            <div className="grid grid-cols-12">
              <div className="pb-6 col-span-full md:pb-0 md:col-span-6">
              <h1 className="text-2xl font-medium text-amber-600">Sweet Nectar</h1>
              <p className="text-sm  text-gray-700 py-3">Extracted during litchi bloom season, this honey has a light golden color with fruity sweetness. Collected fresh from natural hives, this honey is raw, unprocessed, and packed with nutrients.Harvested from mustard fields, this honey has a mild taste and is highly nutritious.With a focus on convenience, Ghorer Bazar operates primarily online, bringing the goodness of nature straight to your doorstep. Whether you're seeking to elevate your wellness journey or simply enjoy natural, wholesome foods, Ghorer Bazar is your go-to destination for authentic, trustworthy products.</p>
              </div>
              <div className="col-span-6 text-center md:text-left md:col-span-3">
                <p className="pb-1 text-lg font-medium"></p>
                
              </div>
              <div className="col-span-6 text-center md:text-left md:col-span-3">
                <p className="pb-1 text-lg font-medium text-amber-600">QUICK HELP</p>
               <ul>
                <Link href={"/"} >Home</Link>
               </ul>
              </div>
            </div>
            <div className="">
              <div className="flex flex-col self-center text-sm text-center md:block lg:col-start-1 md:space-x-6">
                <span>©2025 All rights reserved</span>
                  <span>Privacy policy</span>
                  <span>Terms of service</span>
              </div>
            
            </div>
          </div>
        </footer>
      </Boundary>
    </div>
  );
};

export default Footer;
