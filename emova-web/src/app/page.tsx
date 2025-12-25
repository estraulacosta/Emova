import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Evidence from "@/components/sections/Evidence";
import Method from "@/components/sections/Method";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="problema">
        <Problem />
      </div>
      <div id="solucion">
        <Solution />
      </div>
      <div id="evidencia">
        <Evidence />
      </div>
      <div id="metodo">
        <Method />
      </div>
      <div id="nosotros">
        <About />
      </div>
      <div id="contacto">
        <Contact />
      </div>
    </main>
  );
}

