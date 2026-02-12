import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle } from 'lucide-react';
import { expertise } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc3MDg4MzM0Mnww&ixlib=rb-4.1.0&q=85"
                alt="Modern development setup"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent" />
            </div>

            {/* Decorative card */}
            <Card className="absolute -bottom-6 -right-6 p-6 bg-background/95 backdrop-blur-sm border-2 border-emerald-500/20 shadow-xl max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
                </div>
                <div>
                  <div className="font-bold text-lg">SDET Certified</div>
                  <div className="text-sm text-muted-foreground">Industry Expert</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <div>
              <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
                About Me
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Your On-Demand <span className="text-emerald-500">QA Partner</span>
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                I am a Software Development Engineer in Test (SDET) specializing in automation 
                and scalable QA systems. I work with startups, freelancers, and growing teams 
                that need professional testing without the expense of a full-time QA hire.
              </p>
              <p>
                I focus on building automation-first testing strategies that reduce bugs, speed 
                up releases, and increase confidence in every deployment.
              </p>
              <p>
                With hands-on experience in modern testing frameworks and CI/CD workflows, 
                I help teams ship faster while maintaining quality.
              </p>
            </div>

            {/* Expertise list */}
            <div className="pt-6">
              <h3 className="text-xl font-semibold mb-4">Key Expertise:</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {expertise.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-muted-foreground group"
                  >
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
