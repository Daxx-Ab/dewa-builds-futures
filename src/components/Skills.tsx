import { Card, CardContent } from './ui/card';
import { Code, Globe, Settings, Wrench } from 'lucide-react';
import { AnimatedSkillBar } from './AnimatedSkillBar';

export const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'Dart', level: 85 },
        { name: 'C++', level: 80 },
        { name: 'Java', level: 75 },
        { name: 'JavaScript', level: 70 }
      ],
      color: 'primary'
    },
    {
      title: 'Web Development',
      icon: Globe,
      skills: [
        { name: 'Firebase', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'SQL', level: 85 },
        { name: 'FastAPI', level: 75 }
      ],
      color: 'accent'
    },
    {
      title: 'Tools & Software',
      icon: Settings,
      skills: [
        { name: 'QuickBooks', level: 95 },
        { name: 'MATLAB', level: 80 },
        { name: 'Arduino', level: 75 },
        { name: 'Cisco Configuration', level: 70 },
        { name: 'Git/GitHub', level: 85 }
      ],
      color: 'success'
    },
    {
      title: 'Languages',
      icon: Wrench,
      skills: [
        { name: 'Amharic', level: 100, subtitle: 'Native' },
        { name: 'Afan Oromo', level: 95, subtitle: 'Fluent' },
        { name: 'English', level: 90, subtitle: 'Fluent' },
        { name: 'Spanish', level: 40, subtitle: 'Basic' },
        { name: 'Hebrew', level: 35, subtitle: 'Basic' }
      ],
      color: 'warning'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary',
          text: 'text-primary',
          light: 'bg-primary/10'
        };
      case 'accent':
        return {
          bg: 'bg-accent',
          text: 'text-accent',
          light: 'bg-accent/10'
        };
      case 'success':
        return {
          bg: 'bg-success',
          text: 'text-success',
          light: 'bg-success/10'
        };
      case 'warning':
        return {
          bg: 'bg-warning',
          text: 'text-warning',
          light: 'bg-warning/10'
        };
      default:
        return {
          bg: 'bg-primary',
          text: 'text-primary',
          light: 'bg-primary/10'
        };
    }
  };

  return (
    <section id="skills" className="py-20 bg-surface relative overflow-hidden">
      {/* Floating blur elements for depth */}
      <div className="absolute -top-10 left-10 w-32 h-32 bg-gradient-primary/20 rounded-full blur-2xl opacity-70 animate-pulse z-0"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-accent/20 rounded-full blur-2xl opacity-60 animate-pulse z-0" style={{animationDelay: '1s'}}></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            Skills & Expertise
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto relative group">
            <span className="relative z-10">
              A comprehensive skill set spanning programming, web development, financial tools, and multilingual communication
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const colors = getColorClasses(category.color);
            
            return (
              <Card 
                key={categoryIndex} 
                className="bg-surface-elevated border-border hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:scale-105"
                style={{animationDelay: `${categoryIndex * 0.1}s`}}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <CardContent className="p-8 relative z-10">
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                      <category.icon className="h-6 w-6 text-white relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground relative">
                      {category.title}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="relative group">
                        <AnimatedSkillBar 
                          skill={skill}
                          color={category.color}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md pointer-events-none"></div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Skills Note */}
        <div className="text-center mt-12">
          <div className="bg-gradient-card border border-border rounded-xl p-8 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <h3 className="text-xl font-semibold text-foreground mb-4 relative">
              Continuous Learning
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
            </h3>
            <p className="text-foreground-secondary max-w-2xl mx-auto relative">
              <span className="relative z-10">
                Always eager to learn new technologies and expand my skill set. Currently exploring machine learning, 
                cloud computing, and advanced financial modeling techniques to stay at the forefront of innovation.
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};