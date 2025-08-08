import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#education', label: 'Education' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#leadership', label: 'Leadership' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-elevated/95 backdrop-blur-sm border-b border-border shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary via-accent to-primary shadow-md flex items-center justify-center animate-pulse">
              <span className="text-lg font-bold text-primary-foreground select-none">DW</span>
            </div>
            <h1 className="text-xl font-bold text-foreground tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Dewa Warie</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="relative text-foreground-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-smooth focus:outline-none group overflow-hidden"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="absolute left-1/2 -translate-x-1/2 bottom-1 h-0.5 w-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full group-hover:w-4/5 group-hover:h-1 transition-all duration-300"></span>
                  <span className="absolute inset-0 group-hover:bg-primary/10 rounded-md blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="relative"
            >
              <span className="absolute -inset-2 bg-gradient-to-tr from-primary/10 via-accent/10 to-primary/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden animate-in fade-in zoom-in-95">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-surface-elevated border-b border-border rounded-b-xl shadow-lg">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="relative text-foreground-secondary hover:text-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-smooth focus:outline-none group overflow-hidden"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute left-1/2 -translate-x-1/2 bottom-1 h-0.5 w-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full group-hover:w-4/5 group-hover:h-1 transition-all duration-300"></span>
                <span className="absolute inset-0 group-hover:bg-primary/10 rounded-md blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};