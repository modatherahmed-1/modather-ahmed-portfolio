import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Contact } from './components/Contact';
import { CurrentFocus } from './components/CurrentFocus';
import { CursorGlow } from './components/CursorGlow';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#000000] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#D4A017] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <BackgroundCanvas />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <CurrentFocus />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
