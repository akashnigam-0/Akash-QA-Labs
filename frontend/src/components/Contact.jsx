import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Mail, Linkedin, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock submission - store in browser console for now
    console.log('Contact Form Submission:', formData);
    
    // Show success message
    toast.success('Message sent successfully! I\'ll get back to you within 24 hours.');
    
    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitted(true);
    
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: '0akashnigam@gmail.com',
      link: 'mailto:0akashnigam@gmail.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Akash Nigam',
      link: 'https://www.linkedin.com/in/akash-nigam-87a689201/'
    }
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/30 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
            Get In Touch
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Let's Improve Your <span className="text-emerald-500">Software Quality</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tell me about your project and testing needs. I'll respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left - Contact Form */}
          <Card className="p-8 bg-background/50 backdrop-blur-sm border-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={handleChange}
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your testing needs and project details..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-lg group shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all"
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Request Consultation
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Right - Contact Info */}
          <div className="space-y-8">
            {/* Contact methods */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-6">Other Ways to Connect</h3>
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <a
                    key={index}
                    href={method.link}
                    target={method.label === 'LinkedIn' ? '_blank' : undefined}
                    rel={method.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                    className="flex items-center space-x-4 p-4 rounded-xl border-2 border-border hover:border-emerald-500/50 bg-background/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group card-hover-effect"
                  >
                    <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                      <Icon className="h-6 w-6 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-emerald-500 transition-colors">
                        {method.label}
                      </div>
                      <div className="text-sm text-muted-foreground">{method.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Response time */}
            <Card className="p-6 bg-gradient-to-br from-emerald-500/5 to-transparent border-2 border-emerald-500/20">
              <div className="flex items-start space-x-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Quick Response Guaranteed</h4>
                  <p className="text-muted-foreground">
                    I typically respond within 24 hours during business days. For urgent matters, 
                    please reach out via LinkedIn or email directly.
                  </p>
                </div>
              </div>
            </Card>

            {/* Availability */}
            <Card className="p-6 bg-background/50 backdrop-blur-sm border-2">
              <h4 className="font-semibold text-lg mb-4">Availability</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM IST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Time</span>
                  <span className="font-medium text-emerald-500">Within 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time Zone</span>
                  <span className="font-medium">IST (GMT+5:30)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
