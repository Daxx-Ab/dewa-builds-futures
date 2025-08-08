import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Education } from '../components/Education';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Leadership } from '../components/Leadership';
import { Skills } from '../components/Skills';
import { Contact } from '../components/Contact';
import { InteractiveBackground } from '../components/InteractiveBackground';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <InteractiveBackground />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Leadership />
        <Skills />
        <Contact />
      </div>
      
      {/* Footer */}
      <footer className="bg-surface border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-foreground-muted">
            © 2024 Dewa Abebe Warie. Built with passion and attention to detail.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
