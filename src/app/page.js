import Banner from "@/Component/Banner/Banner";
import Footer from "@/Component/Footer/Footer";
import Navbar from "@/Component/Navbar/Navbar";
import Product from "@/Component/Product/Product";

export default function Home() {
  return (
    <div className=" mx-auto">
      <Navbar></Navbar>
      <Banner></Banner>
      <Product></Product>
      <Footer></Footer>
    </div>
  );
}
