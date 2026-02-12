import React from 'react';
import { Badge } from './ui/badge';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { processSteps } from '../data/mock';

const Process = () => {
  return (
    <section id="process" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
            How It Works
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Simple <span className="text-emerald-500">4-Step</span> QA Process
          </h2>
          <p className="text-lg text-muted-foreground">
            From consultation to continuous optimization — a proven workflow for quality results
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Step number badge */}
                <div className="relative z-10 mb-6 flex justify-center">
                  <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-2xl font-bold text-emerald-500">{step.id}</span>
                  </div>
                </div>

                {/* Arrow connector - desktop only */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] z-0">
                    <ArrowRight className="h-5 w-5 text-emerald-500/50 absolute right-0" />
                  </div>
                )}

                {/* Content */}
                <div className="text-center space-y-3">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Checkmark icon */}
                <div className="flex justify-center mt-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500/50" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            <span className="text-sm font-medium">Average time to value: 1-2 weeks</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
