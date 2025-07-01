
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "The AI Accelerate team helped us implement Agentforce Implementation Services in record time, resulting in a 40% reduction in customer service response times.",
    author: "Sarah Johnson",
    position: "CIO, Healthcare Solutions Inc."
  },
  {
    quote: "Their expertise with Microsoft Azure AI Foundry transformed our operations. The agents they built have automated our most complex processes with incredible accuracy.",
    author: "Michael Chen",
    position: "VP of Digital Transformation, Global Retail"
  },
  {
    quote: "The multi-cloud implementation provided by AI Accelerate allowed us to leverage AWS SageMaker while maintaining our existing infrastructure. Truly impressive work.",
    author: "James Wilson",
    position: "CTO, Financial Services Group"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-brand-dark-blue to-brand-dark">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Client success stories</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-gray-800">
            Hear from organizations that have transformed their operations with our AI agent solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="glass-card border-white/10">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/60 mb-4" />
                <p className="mb-6 text-gray-800 italic">"{testimonial.quote}"</p>
                <div className="mt-auto">
                  <h4 className="font-semibold">{testimonial.author}</h4>
                  <p className="text-sm text-gray-800">{testimonial.position}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
