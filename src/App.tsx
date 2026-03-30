import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import ProblemSolution from "./components/ProblemSolution";
import Services from "./components/Services";
import Process from "./components/Process";
import SocialProof from "./components/SocialProof";
import Differentiation from "./components/Differentiation";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black selection:bg-[#E2FF00] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <ProblemSolution />
        <Services />
        <Process />
        <SocialProof />
        <Differentiation />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
