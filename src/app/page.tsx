import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import PCBuilderTeaser from "@/components/PCBuilderTeaser";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden text-foreground">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <PCBuilderTeaser />
      <Footer />
    </main>
  );
}
