import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="bg-white/90 backdrop-blur-md shadow-soft">
      
      <div className="main-container"> {/* Changed to main-container for consistency */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">About Us</h2> {/* Changed text color */}
          <div className="h-1 w-20 bg-repoz-blue mx-auto mb-8"></div> {/* Changed background color */}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed"> {/* Changed text color */}
              At AI accelerate, our mission is to empower organizations to harness the transformative potential of AI Agents across their enterprise. We understand that implementing AI solutions isn't just about technology — it's about creating meaningful business outcomes and preparing your organization for the future.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed"> {/* Changed text color */}
              With a team of certified experts and strategic partnerships with leading AI platforms, we've successfully delivered multi-cloud AI integrations that drive innovation and efficiency for businesses of all sizes.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 space-y-4 shadow-sm border border-gray-200"> {/* Updated card styling */}
            <div className="flex items-start gap-4">
              <div className="p-2 bg-repoz-light-blue rounded-lg"> {/* Updated icon background */}
                <CheckCircle2 className="h-6 w-6 text-repoz-blue" /> {/* Updated icon color */}
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-repoz-soft-black">Certified Experts</h3> {/* Changed text color */}
                <p className="text-gray-600">Our team holds certifications across all major AI platforms and cloud services</p> {/* Changed text color */}
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-2 bg-repoz-light-blue rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-repoz-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-repoz-soft-black">Strategic Partnerships</h3>
                <p className="text-gray-600">Official partners with Salesforce Consulting, Microsoft, Google, AWS, IBM, and Oracle</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-2 bg-repoz-light-blue rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-repoz-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-repoz-soft-black">Multi-Cloud Expertise</h3>
                <p className="text-gray-600">Seamless integration across hybrid and multi-cloud environments</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-2 bg-repoz-light-blue rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-repoz-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-repoz-soft-black">Proven Results</h3>
                <p className="text-gray-600">Track record of successful AI agent implementations with measurable ROI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;