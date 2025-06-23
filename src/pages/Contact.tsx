import React, { useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const ContactForm = () => {
  useEffect(() => {
    const meetingsScript = document.createElement("script");
    meetingsScript.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    meetingsScript.type = "text/javascript";
    meetingsScript.async = true;
    document.body.appendChild(meetingsScript);

    const formScript = document.createElement("script");
    formScript.src = "//js-na2.hsforms.net/forms/embed/v2.js";
    formScript.charset = "utf-8";
    formScript.type = "text/javascript";
    formScript.onload = () => {
      // @ts-ignore
      if (window.hbspt) {
        // @ts-ignore
        window.hbspt.forms.create({
          portalId: "242872722",
          formId: "1c3aebf1-8776-41f7-864c-43d84b903e62",
          region: "na2",
          target: "#hubspot-form-container"
        });
      }
    };
    document.body.appendChild(formScript);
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
              <div className="flex gap-[9%]">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-blue-500" />
                  </div>
                  <p className="text-gray-700">🇺🇸 +91 8792041291</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-gray-700 mt-2">🇮🇳 +91 8792041291</p>
                    <p className="text-gray-700 mt-2">🇮🇳 +91 7204030302</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Mail className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-gray-700">contact@repoz.ai</p>
              </div>

              {/* First Row: 3 Addresses Full */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

              {/* Second Row: 2 Short Addresses */}
              <div className="flex gap-[9%] mt-6">
                <div>
                  <div className="flex items-center  gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="font-bold">India</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    Hitech City, Jubilee Hills<br />
                    Hyderabad.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MapPin className="h-5 w-5 text-blue-500" />
                    </div>
                    <span className="font-bold">India</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    T-Nagar, Chepauk<br />
                    Chennai.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: HubSpot Form Embed */}
          <div>
            <Card className="p-8 shadow-lg border-0">
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
              <div id="hubspot-form-container" />
            </Card>
          </div>
        </div>

        {/* Consultation Card */}
        <Card className="p-6 bg-gray-50 border-0 shadow-sm mt-10">
          <h2 className="text-xl font-bold mb-3">Get a Free Consultation</h2>
          <p className="text-gray-600">
            Schedule a 30-minute call with our Agentforce experts to discuss your
            specific needs and how we can help.
          </p>
        </Card>

        {/* HubSpot Meetings Embed */}
        <div
          id='scheduleconsult'
          className="meetings-iframe-container mt-[2%]"
          data-src="https://meetings-na2.hubspot.com/saran?embed=true"
        ></div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactForm;
