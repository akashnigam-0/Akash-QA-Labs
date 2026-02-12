import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle } from 'lucide-react';
import { benefits } from '../data/mock';

const WhyChooseMe = () => {
  return (
    <section id="why-choose" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
                Why Choose Me
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Smarter Than Hiring <span className="text-emerald-500">Full-Time QA</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Get enterprise-level QA expertise without the overhead, commitment, or hiring costs 
                of a full-time position.
              </p>
            </div>

            <div className="space-y-3 pt-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-base text-muted-foreground group-hover:text-foreground transition-colors">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual Card */}
          <div className="relative">
            <Card className="p-8 bg-gradient-to-br from-emerald-500/5 to-transparent border-2 border-emerald-500/20 shadow-xl">
              <div className="space-y-8">
                {/* Cost Comparison */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Cost Comparison</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-background rounded-lg">
                      <span className="text-muted-foreground">Full-Time QA Engineer</span>
                      <span className="font-bold text-lg line-through">$80k-120k/yr</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-emerald-500/10 rounded-lg border-2 border-emerald-500/30">
                      <span className="font-semibold">Part-Time QA Partnership</span>
                      <span className="font-bold text-lg text-emerald-500">70% Less</span>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-background rounded-lg">
                    <div className="text-3xl font-bold text-emerald-500">0</div>
                    <div className="text-sm text-muted-foreground mt-1">Hiring Delays</div>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg">
                    <div className="text-3xl font-bold text-emerald-500">1-2</div>
                    <div className="text-sm text-muted-foreground mt-1">Days to Start</div>
                  </div>
                </div>

                {/* Value Props */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm">No recruitment costs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm">No benefits or overhead</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm">Scale up or down anytime</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm">Expert from day one</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
