import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Bot, Search, Settings, GitBranch, Users, ClipboardCheck } from 'lucide-react';
import { services } from '../data/mock';

const iconMap = {
  bot: Bot,
  search: Search,
  settings: Settings,
  'git-branch': GitBranch,
  users: Users,
  'clipboard-check': ClipboardCheck
};

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
            Services
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            QA Services Tailored for <span className="text-emerald-500">Growing Teams</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive testing solutions designed to help startups ship faster without compromising quality
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className="group card-hover-effect border-2 bg-background/50 backdrop-blur-sm relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Shine effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent animate-shimmer" />
                </div>
                
                <CardHeader className="space-y-4 relative z-10">
                  <div className="h-14 w-14 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7 text-emerald-500" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-emerald-500 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-lg">
            All services emphasize:{' '}
            <span className="font-semibold text-foreground">Speed</span>,{' '}
            <span className="font-semibold text-foreground">Reliability</span>,{' '}
            <span className="font-semibold text-foreground">Cost-Efficiency</span>, and{' '}
            <span className="font-semibold text-foreground">Startup Scalability</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
