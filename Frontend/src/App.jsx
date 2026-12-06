import React, { useEffect } from "react";
import Navbar from "./feature/portfolio/ui/components/Navbar";
import HomePage from "./feature/portfolio/ui/pages/HomePage";
import AboutMePage from "./feature/portfolio/ui/pages/AboutMePage";
import ProjectPage from "./feature/portfolio/ui/pages/ProjectPage";
import ContactPage from "./feature/portfolio/ui/pages/ContactPage";
import Lenis from "lenis";
import TestinomialsPage from "./feature/portfolio/ui/pages/TestinomialsPage";
import ChatBot from "./feature/portfolio/ui/components/ChatBot";

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--main-bg)] text-[var(--secondary-color)]">
      <Navbar />

      <ChatBot />
      <div>
        <section id="home" className="scroll-mt-20">
          <HomePage />
        </section>

        <section id="about-me">
          <AboutMePage />
        </section>

         <section id="testimonials">
          <TestinomialsPage />
        </section>

        <section id="projects">
          <ProjectPage />
        </section>

        <section id="contact" className="scroll-mt-20">
          <ContactPage />
        </section>
      </div>
    </main>
  );
};

export default App;
