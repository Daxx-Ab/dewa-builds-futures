import { Card, CardContent } from './ui/card';
import { Code, Database, Smartphone, ExternalLink, Github } from 'lucide-react';
import { Button } from './ui/button';

export const Projects = () => {
  const projects = [
    {
      title: 'Firebase-based Attendance System',
      description: 'A comprehensive digital attendance tracking solution built with Firebase real-time database, featuring automated reporting and analytics dashboard.',
      technologies: ['Firebase', 'React', 'TypeScript', 'Chart.js'],
      features: [
        'Real-time attendance tracking',
        'Automated report generation',
        'Analytics dashboard with visualizations',
        'Multi-user role management',
        'Export functionality for reports'
      ],
      icon: Database,
      category: 'Web Application'
    },
    {
      title: 'QR Code Digital Payment Integration',
      description: 'Secure digital payment system with QR code functionality, integrating MongoDB for data management and FastAPI for backend services.',
      technologies: ['FastAPI', 'MongoDB', 'Python', 'QR Generation', 'Payment APIs'],
      features: [
        'QR code generation and scanning',
        'Secure payment processing',
        'Transaction history tracking',
        'Multi-payment gateway support',
        'Real-time payment notifications'
      ],
      icon: Smartphone,
      category: 'FinTech Solution'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Projects</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
            Innovative solutions combining technical expertise with practical business applications
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-surface-elevated border-border hover:shadow-lg transition-smooth group">
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-smooth">
                      <project.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1">{project.title}</h3>
                      <span className="text-sm text-accent font-medium">{project.category}</span>
                    </div>
                  </div>
                  <Code className="h-5 w-5 text-foreground-muted" />
                </div>

                {/* Description */}
                <p className="text-foreground-secondary mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-medium text-foreground mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="font-medium text-foreground mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-foreground-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button variant="outline" size="sm" className="border-foreground-muted hover:bg-muted">
                    <Github className="mr-2 h-4 w-4" />
                    Source Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Projects Note */}
        <div className="text-center mt-12">
          <p className="text-foreground-muted mb-4">More projects available on request</p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};