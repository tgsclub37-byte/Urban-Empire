import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Collections from "./components/Collections";
import Lookbook from "./components/Lookbook";
import Culture from "./components/Culture";
import Features from "./components/Features";
import About from "./components/About";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-urban-black text-urban-white font-body">
      <Navbar />
      <Hero />
      <Marquee />
      <Collections />
      <Lookbook />
      <Culture />
      <Features />
      <About />
      <Newsletter />
      <Footer />
    </div>
  );
}
