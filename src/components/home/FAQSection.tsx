import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
    const faqs = [
        {
          question: "What is covered in the Migrator demo video?",
          answer: "The demo covers how Migrator automates extraction, analysis, and conversion of data models, and expressions from source BI platform into Power BI or Tableau compatible artifacts."
        },
        {
          question: "Which platforms does Migrator support?",
          answer: "Migrator currently supports migrations from Cognos, Business Objects, Tableau, Microstrategy  and QlikSense to Microsoft Power BI, Tableau and Looker with support for other platforms coming soon."
        },
        {
          question: "Can Migrator convert visualizations and measures automatically?",
          answer: "No. Migrator focuses on the heavy lifting by automating the conversion of data models and calculations—including measures, dimensions, and expressions—into Power BI-ready structures using DAX. While visualizations are not automatically recreated, Migrator provides detailed guidance and mapping to help users efficiently rebuild reports in Power BI based on the original structure and logic."
        },
        {
          question: "How does Migrator handle complex logic like set analysis or calculated fields?",
          answer: "Migrator intelligently parses and translates complex logic—such as calculated fields, expressions, or advanced filtering constructs—from the source platform into equivalent Power BI DAX expressions wherever possible. Any elements that require manual review are clearly flagged for user attention."
        },
        {
          question: "Can I preview or validate the migration results before finalizing?",
          answer: "Absolutely. Migrator provides detailed validation reports, transformation logs, and side-by-side comparisons to help ensure accuracy and completeness before moving the content into Power BI."
        },
        {
          question: "Is there a pre-analysis done on the source platform to help with scoping?",
          answer: "Yes. Migrator performs an in-depth pre-analysis of the source platform—whether it’s BOBJ, QlikSense, or Cognos—to assess dashboard complexity, data model structure, dependencies, and logic coverage. This analysis helps teams estimate effort, identify potential migration challenges, and define the scope accurately before beginning the actual migration process."
        },
        {
          question: "Does Migrator provide testing tools or automation for migration validation?",
          answer: "Yes. Migrator includes automated testing tools to validate migrated logic, calculations, and data consistency. It offers detailed comparison reports between the source and target environments, making it easier to detect discrepancies and ensure a reliable, high-quality migration outcome."
        }
      ];

  return (
    <section id="faq" className="py-[3%] bg-white">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 gradient-text">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Migrator and how it simplifies your journey from QlikSense or Tableau to Power BI.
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