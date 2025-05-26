import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        'https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/repoz-main-website/contact',
        {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      await response.json();
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (error: any) {
      toast({
        title: "Error sending message",
        description: error.message || 'Something went wrong.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Inject HubSpot meetings script on mount
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="max-w-18xl mx-auto px-4 md:px-6 py-12 flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20 pb-20">
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          {/* Left side content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold">
                Ready to <span className="text-blue-500">Get Started?</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Contact us today for a personalized consultation. Let's discuss how
                our Agentforce solutions can transform your customer interactions.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Phone className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-gray-700">+91 8792041291</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Mail className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-gray-700">hello@repoz.ai</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* USA Address */}
                <div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="font-bold">USA</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    12705 Century Drive,<br />
                    Suite: D,<br />
                    Alpharetta, Georgia - 30009<br />
                    United States.
                  </p>
                </div>

                {/* India Address 1 */}
                <div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="font-bold">India</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    G5, Sohan RNR Orchid,<br />
                    Alphine Eco Road,<br />
                    Mahadevapura,<br />
                    Bangalore 560057.
                  </p>
                </div>

                {/* India Address 2 */}
                <div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="font-bold">India</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    No.4, SV Complex,<br />
                    AIR Bypass Road,<br />
                    Tirupati, Andhra Pradesh,<br />
                    India 517501.
                  </p>
                </div>
              </div>
            </div>

            {/* Consultation Card */}
            <Card className="p-6 bg-gray-50 border-0 shadow-sm">
              <h2 className="text-xl font-bold mb-3">Get a Free Consultation</h2>
              <p className="text-gray-600">
                Schedule a 30-minute call with our Agentforce experts to discuss your
                specific needs and how we can help.
              </p>
            </Card>

            {/* HubSpot Meetings Embed */}
            
          </div>

          {/* Right side form */}
          <div>
            <Card className="p-8 shadow-lg border-0">
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                    Company
                  </label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[120px]"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-900 hover:bg-blue-700 text-white"
                  disabled={isSubmitting}
                >
                  <span>Send Message</span>
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card>
            
          </div>
          
        </div>
        <div className="meetings-iframe-container mt-[5%]" data-src="https://meetings-na2.hubspot.com/saran?embed=true"></div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactForm;
