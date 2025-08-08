import { Card, CardContent } from './ui/card';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export const Experience = () => {
  const experiences = [
    {
      title: 'Accountant',
      company: 'Guji Highlands',
      location: 'Addis Ababa, Ethiopia',
      period: '2023 - Present',
      type: 'Full-time',
      description: 'Managing financial records, preparing reports, and ensuring compliance with accounting standards.',
      achievements: [
        'Streamlined financial reporting processes, reducing monthly closing time by 25%',
        'Implemented cost tracking systems that improved budget accuracy',
        'Collaborated with cross-functional teams to optimize financial workflows'
      ]
    },
    {
      title: 'Freelance Transcriptionist',
      company: 'Various Clients',
      location: 'Remote',
      period: '2022 - Present',
      type: 'Freelance',
      description: 'Providing high-quality transcription services across multiple industries with exceptional attention to detail.',
      achievements: [
        'Successfully completed 400+ transcription projects',
        'Maintained 99% accuracy rate across all deliverables',
        'Built long-term relationships with international clients',
        'Specialized in technical and business content transcription'
      ]
    },
    {
      title: 'Software and Network Office Intern',
      company: 'Hawassa University',
      location: 'Hawassa, Ethiopia',
      period: '2022 - 2023',
      type: 'Internship',
      description: 'Gained hands-on experience in network administration, software maintenance, and IT support.',
      achievements: [
        'Assisted in network configuration and troubleshooting',
        'Supported software installation and maintenance across university labs',
        'Documented IT procedures and created user guides',
        'Collaborated with technical team on infrastructure projects'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background relative overflow-hidden">
      {/* Floating blur elements for depth */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-primary/20 rounded-full blur-2xl opacity-60 animate-pulse z-0"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl opacity-70 animate-pulse z-0" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            Experience
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto relative group">
            <span className="relative z-10">
              Professional journey spanning accounting, technology, and freelance work with a focus on excellence and innovation
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:scale-[1.02]"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <CardContent className="p-8 relative z-10">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Left Column - Header Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                        <Briefcase className="h-5 w-5 text-primary-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                      <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full group-hover:scale-105 transition-transform duration-300">
                        {exp.type}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-foreground-muted group-hover:text-primary transition-colors duration-300">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-foreground-muted group-hover:text-primary transition-colors duration-300">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Main Content */}
                  <div className="lg:col-span-3">
                    <h3 className="text-xl font-semibold text-foreground mb-2 relative">
                      {exp.title}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                    </h3>
                    <h4 className="text-lg text-primary font-medium mb-4 group-hover:text-primary/80 transition-colors duration-300">{exp.company}</h4>
                    
                    <p className="text-foreground-secondary mb-6 group-hover:text-foreground transition-colors duration-300">{exp.description}</p>
                    
                    <div>
                      <h5 className="font-medium text-foreground mb-3 relative group">
                        <span className="relative z-10">Key Achievements:</span>
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                            <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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