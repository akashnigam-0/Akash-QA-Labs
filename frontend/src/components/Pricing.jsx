import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle, Sparkles } from 'lucide-react';
import { pricingModels } from '../data/mock';

const Pricing = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 md:py-32 bg-muted/30 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 text-emerald-600 border-emerald-600">
            Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Flexible Pricing for <span className="text-emerald-500">Startups</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Affordable plans tailored to your project size and testing needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingModels.map((model) => (
            <Card
              key={model.id}
              className={`relative group hover:shadow-xl transition-all duration-300 ${
                model.popular
                  ? 'border-2 border-emerald-500 shadow-lg scale-105'
                  : 'border-2 hover:border-emerald-500/50'
              }`}
            >
              {model.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-emerald-600 text-white">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="space-y-4 pb-8">
                <CardTitle className="text-2xl">{model.title}</CardTitle>
                <CardDescription className="text-base">{model.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {model.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  className={`w-full ${
                    model.popular
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'variant-outline'
                  }`}
                  variant={model.popular ? 'default' : 'outline'}
                >
                  Get Custom Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom info */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-lg text-muted-foreground">
            All plans include clear communication, regular reporting, and quality guarantees
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>No hidden fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>24hr response time</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
