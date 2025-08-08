import { ArrowDown, Download, Mail, Code, Sparkles } from 'lucide-react';
import profileImage from '../assets/profile.jpg'; // Add this import (change filename to match your image)
import { Button } from './ui/button';
import { useEffect, useState } from 'react';

export const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number}>>([]);

  const roles = [
    'Full Stack Developer',
    'Engineering Graduate', 
    'Finance Expert',
    'Technology Innovator'
  ];

  useEffect(() => {
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const typeEffect = () => {
      const current = roles[currentRole];
      
      if (isDeleting) {
        setDisplayText(current.substring(0, currentChar - 1));
        currentChar--;
      } else {
        setDisplayText(current.substring(0, currentChar + 1));
        currentChar++;
      }

      if (!isDeleting && currentChar === current.length) {
        timeoutId = setTimeout(() => {
          isDeleting = true;
          typeEffect();
        }, 2000);
      } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
        timeoutId = setTimeout(typeEffect, 500);
      } else {
        timeoutId = setTimeout(typeEffect, isDeleting ? 50 : 50);
      }
    };

    timeoutId = setTimeout(typeEffect, 100);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const createParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1
      }));
      setParticles(newParticles);
    };

    createParticles();
  }, []);

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-primary/20 rounded-full animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.id * 0.1}s`,
              animationDuration: `${3 + particle.size}s`
            }}
          />
        ))}
      </div>

      {/* Floating Code Elements */}
      <div className="absolute top-20 left-10 text-primary/30 animate-bounce hover:scale-110 hover:text-primary/50 transition-all duration-300 cursor-pointer" style={{animationDelay: '1s'}}>
        <Code size={24} />
      </div>
      <div className="absolute top-40 right-20 text-accent/30 animate-bounce hover:scale-110 hover:text-accent/50 transition-all duration-300 cursor-pointer" style={{animationDelay: '2s'}}>
        <Sparkles size={20} />
      </div>
      <div className="absolute bottom-40 left-20 text-primary/30 animate-bounce hover:scale-110 hover:text-primary/50 transition-all duration-300 cursor-pointer" style={{animationDelay: '3s'}}>
        <Code size={16} />
      </div>
      
      {/* Additional floating elements */}
      <div className="absolute top-1/3 left-1/4 text-accent/20 animate-pulse hover:scale-125 transition-transform duration-500 cursor-pointer" style={{animationDelay: '0.5s'}}>
        <div className="w-2 h-2 bg-accent rounded-full"></div>
      </div>
      <div className="absolute bottom-1/3 right-1/4 text-primary/20 animate-pulse hover:scale-125 transition-transform duration-500 cursor-pointer" style={{animationDelay: '1.5s'}}>
        <div className="w-3 h-3 bg-primary rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Profile Image with Hover Effect */}
        <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-primary shadow-hero hover:scale-110 transition-transform duration-500 cursor-pointer group overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <img 
            src={profileImage} 
            alt="Dewa Abebe Warie" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 relative z-10"
          />
          <div className="absolute inset-0 rounded-full border-2 border-primary/30 group-hover:border-primary/60 transition-colors duration-500"></div>
        </div>

        {/* Main Content */}
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
          <span className="block hover:text-primary transition-colors duration-300 relative group">
            Dewa Abebe Warie
            <div className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
          </span>
        </h1>
        
        {/* Dynamic Typing Effect */}
        <div className="text-xl md:text-2xl text-foreground-secondary mb-8 max-w-3xl mx-auto h-16 flex items-center justify-center">
          <span className="text-primary font-semibold border-r-2 border-primary animate-pulse pr-1 relative">
            {displayText}
            <div className="absolute -inset-2 bg-gradient-primary/10 rounded-lg blur-sm opacity-0 animate-pulse"></div>
          </span>
        </div>

        <p className="text-lg text-foreground-muted mb-12 max-w-2xl mx-auto animate-fade-in relative group" style={{animationDelay: '0.5s'}}>
          <span className="relative z-10">
            Passionate about creating innovative web solutions with a unique blend of engineering excellence 
            and financial expertise. Building the future one line of code at a time.
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </p>

        {/* CTA Buttons with Enhanced Effects */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-gradient-primary hover:opacity-90 hover:scale-105 text-primary-foreground shadow-hero transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <Mail className="mr-2 h-5 w-5 group-hover:animate-bounce relative z-10" />
            <span className="relative z-10">Get In Touch</span>
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 group relative overflow-hidden"
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/cv.pdf'; // Change this to match your filename
              link.download = 'Dewa_Abebe_Warie_CV.pdf'; // This will be the downloaded filename
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <Download className="mr-2 h-5 w-5 group-hover:animate-bounce relative z-10" />
            <span className="relative z-10">Download CV</span>
          </Button>
        </div>


      </div>
    </section>
  );
};