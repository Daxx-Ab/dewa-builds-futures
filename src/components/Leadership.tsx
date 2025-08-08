import { Card, CardContent } from './ui/card';
import { Users, Heart, Award, Target } from 'lucide-react';

export const Leadership = () => {
  const leadership = [
    {
      title: 'Counselor & Chairman',
      organization: 'Hawassa University Christian Students Fellowship',
      period: '2022 - Present',
      description: 'Leading spiritual guidance and organizational activities for university students, fostering community engagement and personal development.',
      responsibilities: [
        'Provided counseling and mentorship to 100+ students',
        'Organized community service initiatives and outreach programs',
        'Coordinated weekly fellowship meetings and special events',
        'Developed leadership training programs for student members'
      ],
      icon: Users,
      impact: 'Improved student engagement by 40% and established 5 new community programs'
    },
    {
      title: 'Co-founder',
      organization: 'Little Hearts Club',
      period: '2021 - Present',
      description: 'Founded and co-lead an educational initiative focused on improving educational opportunities and support for underprivileged children.',
      responsibilities: [
        'Co-established organization mission and strategic vision',
        'Developed educational curricula and teaching materials',
        'Coordinated volunteer recruitment and training programs',
        'Managed partnerships with local schools and community centers'
      ],
      icon: Heart,
      impact: 'Reached 200+ children and established educational programs in 3 communities'
    }
  ];

  const achievements = [
    {
      title: 'Community Impact Award',
      description: 'Recognized for outstanding community service and leadership',
      year: '2023'
    },
    {
      title: 'Student Leadership Excellence',
      description: 'Acknowledged for exceptional leadership in student organizations',
      year: '2022'
    }
  ];

  return (
    <section id="leadership" className="py-20 bg-background relative overflow-hidden">
      {/* Floating blur elements for depth */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-primary/20 rounded-full blur-2xl opacity-60 animate-pulse z-0"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl opacity-70 animate-pulse z-0" style={{animationDelay: '1s'}}></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            Leadership & Volunteering
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto relative group">
            <span className="relative z-10">
            Committed to making a positive impact through leadership, mentorship, and community service
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </p>
        </div>

        {/* Leadership Roles */}
        <div className="space-y-8 mb-16">
          {leadership.map((role, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:scale-[1.02]"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <CardContent className="p-8 relative z-10">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Left Column - Header */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                        <role.icon className="h-6 w-6 text-primary-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 relative">
                      {role.title}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                    </h3>
                    <h4 className="text-primary font-medium mb-2 group-hover:text-primary/80 transition-colors duration-300">{role.organization}</h4>
                    <span className="text-sm text-foreground-muted group-hover:text-primary transition-colors duration-300">{role.period}</span>
                  </div>

                  {/* Right Column - Content */}
                  <div className="lg:col-span-3">
                    <p className="text-foreground-secondary mb-6 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                      {role.description}
                    </p>
                    <div className="mb-6">
                      <h5 className="font-medium text-foreground mb-3 relative group">
                        <span className="relative z-10">Key Responsibilities:</span>
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                      </h5>
                      <ul className="space-y-2">
                        {role.responsibilities.map((responsibility, respIndex) => (
                          <li key={respIndex} className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                            <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-success/10 border border-success/20 rounded-lg p-4 relative group overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="h-4 w-4 text-success" />
                        <span className="font-medium text-success">Impact Achieved</span>
                      </div>
                      <p className="text-foreground-secondary group-hover:text-foreground transition-colors duration-300">{role.impact}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center relative group">
            Recognition & Awards
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="bg-surface-elevated border-border hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover:scale-105"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warning/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <CardContent className="p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                    <Award className="h-6 w-6 text-warning-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2 relative">
                    {achievement.title}
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                  </h4>
                  <p className="text-foreground-secondary mb-2 group-hover:text-foreground transition-colors duration-300">{achievement.description}</p>
                  <span className="text-sm font-medium text-primary group-hover:text-primary/80 transition-colors duration-300">{achievement.year}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};