import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portofolio from "../components/Portofolio";
import OrderForm from "../components/OrderForm";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Portofolio />
      <OrderForm />
      <Footer />
    </main>
  );
}