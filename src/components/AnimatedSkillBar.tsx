import { useEffect, useState, useRef } from 'react';

interface AnimatedSkillBarProps {
  skill: {
    name: string;
    level: number;
    subtitle?: string;
  };
  color: string;
}

export const AnimatedSkillBar = ({ skill, color }: AnimatedSkillBarProps) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return { bg: 'bg-primary', text: 'text-primary', light: 'bg-primary/10' };
      case 'accent':
        return { bg: 'bg-accent', text: 'text-accent', light: 'bg-accent/10' };
      case 'success':
        return { bg: 'bg-success', text: 'text-success', light: 'bg-success/10' };
      case 'warning':
        return { bg: 'bg-warning', text: 'text-warning', light: 'bg-warning/10' };
      default:
        return { bg: 'bg-primary', text: 'text-primary', light: 'bg-primary/10' };
    }
  };

  const colors = getColorClasses(color);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 1500;
      const steps = 60;
      const increment = skill.level / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= skill.level) {
          setAnimatedLevel(skill.level);
          clearInterval(timer);
        } else {
          setAnimatedLevel(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, skill.level]);

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground group-hover:text-primary transition-colors">
            {skill.name}
          </span>
          {skill.subtitle && (
            <span className={`text-xs px-2 py-1 ${colors.light} ${colors.text} rounded-full`}>
              {skill.subtitle}
            </span>
          )}
        </div>
        <span className="text-sm text-foreground-muted font-mono">
          {animatedLevel}%
        </span>
      </div>
      
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden relative">
        <div
          className={`h-full ${colors.bg} rounded-full transition-all duration-1000 ease-out relative group-hover:shadow-lg`}
          style={{ width: `${animatedLevel}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
};