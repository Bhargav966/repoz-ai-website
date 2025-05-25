import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { MessageCircle, Send } from 'lucide-react';

const FAQSection = () => {
  const faqs = [
    {
      question: "What is covered in the Repoz demo video?",
      answer: "Our demo video showcases how Repoz helps developers navigate complex codebases. It demonstrates smart search, semantic code understanding, and intuitive repository exploration using real-world examples."
    },
    {
      question: "How long is the demo video?",
      answer: "The demo video is approximately 3-4 minutes long, providing a comprehensive overview of Repoz's key features and how it can transform your development workflow."
    },
    {
      question: "Can I download or share the demo video?",
      answer: "The demo video is streamed directly on our website. While we don't offer direct downloads, you can share the Repoz website link with your team to help them understand the tool."
    },
    {
      question: "Are captions available in the demo video?",
      answer: "Yes, we provide English captions for our demo video to ensure accessibility and help viewers understand the content clearly."
    },
    {
      question: "What programming languages are demonstrated in the video?",
      answer: "The demo video covers multiple languages, including JavaScript, TypeScript, Python, and Java, to show Repoz's versatility across different programming environments."
    },
    {
      question: "Is the video quality high resolution?",
      answer: "We've produced the demo video in high definition (1080p) to ensure clarity and readability of code snippets and interface interactions."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Repoz and how it can transform your development workflow.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200 py-2">
                <AccordionTrigger className="text-left font-medium text-gray-900 hover:text-blue-600 hover:no-underline  py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};






export default FAQSection;