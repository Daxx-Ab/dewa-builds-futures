import { Card, CardContent } from './ui/card';
import { GraduationCap, BookOpen } from 'lucide-react';

export const Education = () => {
  const education = [
    {
      degree: 'BSc in Electrical and Computer Engineering',
      university: 'Hawassa University',
      gpa: '3.75',
      period: '2021 - 2025',
      coursework: [
        'Digital Signal Processing',
        'Control Systems',
        'Microprocessor Systems',
        'Power Electronics',
        'Computer Networks',
        'Software Engineering'
      ]
    },
    {
      degree: 'BSc in Accounting and Finance',
      university: "St. Mary's University",
      gpa: '3.6',
      period: '2023 - Present',
      coursework: [
        'Financial Management',
        'Cost Accounting',
        'Auditing & Assurance',
        'Corporate Finance',
        'International Economics',
        'Financial Analysis'
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-surface relative overflow-hidden">
      {/* Floating blur elements for depth */}
      <div className="absolute -top-10 left-10 w-32 h-32 bg-gradient-primary/20 rounded-full blur-2xl opacity-70 animate-pulse z-0"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-accent/20 rounded-full blur-2xl opacity-60 animate-pulse z-0" style={{animationDelay: '1s'}}></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            Education
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto relative group">
            <span className="relative z-10">
              A strong academic foundation combining technical engineering excellence with comprehensive business knowledge
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <Card 
              key={index} 
              className="bg-surface-elevated border-border hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:scale-105"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <CardContent className="p-8 relative z-10">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                    <GraduationCap className="h-6 w-6 text-primary-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-foreground mb-2 relative">
                      {edu.degree}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                    </h3>
                    <p className="text-foreground-secondary font-medium group-hover:text-foreground transition-colors duration-300">{edu.university}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-foreground-muted group-hover:text-primary transition-colors duration-300">{edu.period}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-primary">GPA:</span>
                        <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-300">{edu.gpa}/4.0</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coursework */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="h-4 w-4 text-accent" />
                    <h4 className="font-medium text-foreground">Relevant Coursework</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {edu.coursework.map((course, courseIndex) => (
                      <div
                        key={courseIndex}
                        className="text-sm text-foreground-secondary bg-muted px-3 py-2 rounded-md relative group hover:bg-gradient-primary/20 hover:text-primary transition-all duration-300"
                      >
                        <span className="relative z-10">{course}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};