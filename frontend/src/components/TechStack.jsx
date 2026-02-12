import React from 'react';
import { Badge } from './ui/badge';
import { 
  Play, Globe, Code, FileCode, Server, Layers, 
  Github, GitMerge, Cog, Zap 
} from 'lucide-react';
import { techStack } from '../data/mock';

const iconMap = {
  play: Play,
  globe: Globe,
  code: Code,
  'file-code': FileCode,
  server: Server,
  layers: Layers,
  github: Github,
  'git-merge': GitMerge,
  cog: Cog,
  zap: Zap
};

const TechStack = () => {
  return (
    <section id="tech-stack" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
            Tech Stack
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Tools & <span className="text-emerald-500">Technologies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Modern testing frameworks and tools I use to deliver reliable automation solutions
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
          {techStack.map((tech, index) => {
            const Icon = iconMap[tech.icon];
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl border-2 border-border hover:border-emerald-500/50 bg-background/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-center space-y-3"
              >
                <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors group-hover:scale-110 duration-300">
                  <Icon className="h-6 w-6 text-emerald-500" />
                </div>
                <span className="text-sm font-medium text-center group-hover:text-emerald-500 transition-colors">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            + Many more tools and frameworks based on your project needs
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
