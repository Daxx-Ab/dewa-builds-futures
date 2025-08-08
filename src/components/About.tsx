import { Card, CardContent } from './ui/card';
import { Users, Clock, Target, Globe } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Clock,
      title: 'Punctuality',
      description: 'Commitment to deadlines and time management excellence'
    },
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Methodical approach to problem-solving and goal achievement'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Strong teamwork and communication skills'
    },
    {
      icon: Globe,
      title: 'Global Mindset',
      description: 'Passion for working in diverse, multicultural environments'
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            About Me
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-primary/20 rounded-full blur-sm animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-accent/20 rounded-full blur-sm animate-pulse" style={{animationDelay: '1s'}}></div>
            
            <h3 className="text-2xl font-semibold text-foreground mb-6 relative group">
              <span className="relative z-10">
                Bridging Engineering Excellence with Financial Expertise
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
            </h3>
            
            <div className="space-y-4 text-foreground-secondary relative">
              <p className="relative group hover:text-foreground transition-colors duration-300">
                <span className="relative z-10">
                  As an Electrical and Computer Engineering graduate with expertise in 
                  Accounting and Finance, I bring a unique perspective that combines technical innovation 
                  with business acumen. My journey has equipped me with both analytical thinking 
                  and practical problem-solving skills essential for modern web development.
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </p>
              
              <p className="relative group hover:text-foreground transition-colors duration-300">
                <span className="relative z-10">
                  With a cumulative GPA of 3.75 in Engineering and 3.6 in Accounting & Finance, I've 
                  demonstrated consistent academic excellence while actively engaging in real-world 
                  applications through internships and freelance work.
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{animationDelay: '0.2s'}}></div>
              </p>
              
              <p className="relative group hover:text-foreground transition-colors duration-300">
                <span className="relative z-10">
                  My passion lies in leveraging technology to create meaningful solutions. I thrive in collaborative environments and am particularly excited 
                  about opportunities to work in multicultural settings.
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{animationDelay: '0.4s'}}></div>
              </p>
            </div>
          </div>

          {/* Right Content - Core Values */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-6 h-6 bg-accent/20 rounded-full blur-sm animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-gradient-primary/20 rounded-full blur-sm animate-pulse" style={{animationDelay: '1.5s'}}></div>
            
            <h3 className="text-2xl font-semibold text-foreground mb-8 relative group">
              <span className="relative z-10">
                Core Values
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card 
                  key={index} 
                  className="bg-gradient-card border-border hover:shadow-lg transition-all duration-300 group relative overflow-hidden hover:scale-105"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <CardContent className="p-6 text-center relative z-10">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                      <value.icon className="h-6 w-6 text-primary-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{value.title}</h4>
                    <p className="text-sm text-foreground-muted group-hover:text-foreground-secondary transition-colors duration-300">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};