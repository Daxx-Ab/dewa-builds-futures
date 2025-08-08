import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Linkedin, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'dewa.abebe@gmail.com',
      href: 'mailto:dewa.abebe@gmail.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/dewa-abebe',
      href: 'https://linkedin.com/in/dewa-abebe'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+251 910 018 831',
      href: 'tel:+251910018831'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Addis Ababa, Ethiopia',
      href: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Floating blur elements for depth */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-primary/20 rounded-full blur-2xl opacity-60 animate-pulse z-0"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl opacity-70 animate-pulse z-0" style={{animationDelay: '1s'}}></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative group">
            Get In Touch
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-primary group-hover:w-full transition-all duration-700 ease-out"></div>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-100%] animate-pulse"></div>
          </div>
          <p className="text-lg text-foreground-secondary max-w-2xl mx-auto relative group">
            <span className="relative z-10">
              Ready to collaborate on innovative projects or discuss opportunities? I'd love to hear from you!
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8 relative group">
              Let's Connect
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
            </h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4 group hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                    <info.icon className="h-5 w-5 text-primary-foreground relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground relative">
                      {info.label}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                    </h4>
                    {info.href !== '#' ? (
                      <a 
                        href={info.href}
                        className="text-foreground-secondary hover:text-primary transition-smooth"
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-foreground-secondary">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gradient-card border border-border rounded-xl p-6 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <h4 className="font-semibold text-foreground mb-4 relative">
                Why Work With Me?
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                  <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">Strong technical background with business acumen</span>
                </li>
                <li className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                  <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">Proven track record in diverse projects</span>
                </li>
                <li className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                  <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">Excellent communication and collaboration skills</span>
                </li>
                <li className="flex items-start gap-3 group/item hover:bg-muted/50 p-2 rounded-md transition-all duration-300">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                  <span className="text-foreground-secondary group-hover/item:text-foreground transition-colors duration-300">Commitment to quality and continuous learning</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-surface-elevated border-border shadow-lg group relative overflow-hidden hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <CardContent className="p-8 relative z-10">
                <h3 className="text-2xl font-semibold text-foreground mb-6 relative group">
                  Send a Message
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-500 ease-out"></div>
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border-border focus:ring-primary focus:border-primary"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border-border focus:ring-primary focus:border-primary"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="border-border focus:ring-primary focus:border-primary"
                      placeholder="Let's discuss a project"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="border-border focus:ring-primary focus:border-primary resize-none"
                      placeholder="Tell me about your project or opportunity..."
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 transition-smooth group relative overflow-hidden"
                    size="lg"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    <Send className="mr-2 h-5 w-5 relative z-10" />
                    <span className="relative z-10">Send Message</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};