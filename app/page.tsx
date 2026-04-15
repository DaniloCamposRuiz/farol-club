import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experiences from "@/components/Experiences";
import Differentials from "@/components/Differentials";
import Gallery from "@/components/Gallery";
import Schedule from "@/components/Schedule";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section id="inicio">
        <Hero />
      </section>
      <section id="sobre">
        <About />
      </section>
      <section id="experiencias">
        <Experiences />
      </section>
      <section id="diferenciais">
        <Differentials />
      </section>
      <section id="galeria">
        <Gallery />
      </section>
      <section id="agenda">
        <Schedule />
      </section>
      <section id="depoimentos">
        <Testimonials />
      </section>
      <section id="contato">
        <ContactForm />
      </section>
      <Footer />
    </main>
  );
}
