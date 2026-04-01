import Hero from "@/components/hero";
import Services from "@/components/services";
import Gallery from "@/components/gallery";
import About from "@/components/about";
import Reviews from "@/components/reviews";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
