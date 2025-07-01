import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const ContactForm = () => {
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const meetingsScript = document.createElement("script");
    meetingsScript.src =
      "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    meetingsScript.type = "text/javascript";
    meetingsScript.async = true;
    document.body.appendChild(meetingsScript);

    const formScript = document.createElement("script");
    formScript.src = "//js-na2.hsforms.net/forms/embed/v2.js";
    formScript.type = "text/javascript";
    formScript.onload = () => {
      // @ts-ignore
      if (window.hbspt) {
        // @ts-ignore
        window.hbspt.forms.create({
          portalId: "242872722",
          formId: "1c3aebf1-8776-41f7-864c-43d84b903e62",
          region: "na2",
          target: "#hubspot-form-container",
        });
      }
    };
    document.body.appendChild(formScript);
  }, []);

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const form = e.currentTarget;
  //   const formData = new FormData(form);

  //   try {
  //     await fetch(
  //       "https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DWd000006f1G2",
  //       {
  //         method: "POST",
  //         mode: "no-cors",
  //         body: formData,
  //       }
  //     );
  //     setSubmitted(true);
  //     form.reset();
  //   } catch (error) {
  //     console.error("Form submission failed:", error);
  //   }
  // };

  return (
    <div className="max-w-18xl mx-auto px-4 md:px-6 py-12 flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20 pb-20">
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          {/* Left content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold">
                Ready to <span className="text-blue-500">Get Started?</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Contact us today for a personalized consultation. Let's discuss how our Agentforce Implementation Services solutions can transform your customer interactions.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex  gap-[9%]">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-gray-700 mt-2">🇺🇸 +1 470-896-7444</p>
                    <p className="text-gray-700 mt-2">🇺🇸 +1 770-847-0728</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-gray-700 mt-2">🇮🇳 +91 72 04 03 03 02</p>
                    <p className="text-gray-700 mt-2">🇮🇳 +91 87 92 04 12 91</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Mail className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-gray-700">contact@repoz.ai</p>
              </div>

              <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-4">
                {/* Address Cards */}
                {[
                  {
                    title: "USA",
                    lines: ["12705 Century Drive,", "Suite: D,", "Alpharetta, Georgia - 30009", "United States."],
                  },
                  {
                    title: "India",
                    lines: ["G5, Sohan RNR Orchid,", "Alphine Eco Road,", "Mahadevapura,", "Bangalore 560057."],
                  },
                  {
                    title: "India",
                    lines: ["No.4, SV Complex,", "AIR Bypass Road,", "Tirupati, Andhra Pradesh,", "India 517501."],
                  },
                ].map((addr, i) => (
                  <div key={i} className="grid ">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <MapPin className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="font-bold">{addr.title}</span>
                    </div>
                    <p className="text-gray-700 mt-2">{addr.lines.map((line, idx) => <div key={idx}>{line}</div>)}</p>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-6">
                {/* More Addresses */}
                {[
                  {
                    title: "Canada",
                    lines: ["Unit 15,", "30 Dean Park Road", "Scarborough, Canada"],
                  },
                  {
                    title: "Australia",
                    lines: ["38 Elizabeth Street", "Cloverdale, Perth", "Western Australia"],
                  },
                ].map((addr, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <MapPin className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="font-bold">{addr.title}</span>
                    </div>
                    <p className="text-gray-700 mt-2">{addr.lines.map((line, idx) => <div key={idx}>{line}</div>)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div>
            <Card className="p-8 shadow-lg border-0">
              <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
              <div id="hubspot-form-container" ref={formRef}></div>
              {/* <form action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DWd000006f1G2" method="POST" >
                  <input type="hidden" name="oid" value="00DWd000006f1G2" />
                  <input type="hidden" name="retURL" value="Thank you" />

                {submitted && (
                  <p className="text-green-600 font-medium mb-4">
                    ✅ Thank you! Your details have been submitted successfully.
                  </p>
                )}

                
                {[
                  { label: "First Name", name: "first_name", type: "text", maxLength: 40 },
                  { label: "Last Name", name: "last_name", type: "text", maxLength: 80 },
                  { label: "Email", name: "email", type: "email", maxLength: 80 },
                  { label: "Title", name: "title", type: "text", maxLength: 40 },
                  { label: "Company", name: "company", type: "text", maxLength: 40 },
                ].map((field) => (
                  <div className="relative z-0 w-full mb-6 group" key={field.name}>
                    <input
                      type={field.type}
                      name={field.name}
                      id={field.name}
                      maxLength={field.maxLength}
                      required
                      placeholder=""
                      className="block py-2.5 px-2 w-full text-sm text-gray-900 bg-transparent border-2 border-gray-300 rounded appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    />
                    <label
                      htmlFor={field.name}
                      className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-5 top-0 z-10 origin-[0] bg-white px-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:scale-5 peer-focus:-translate-y-4 peer-focus:text-blue-600 left-2"
                    >
                      {field.label}
                    </label>
                  </div>
                ))}

                <input
                  type="submit"
                  value="Submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
                />
              </form> */}
            </Card>
          </div>
        </div>

        {/* Consultation Card */}
        <Card className="p-6 bg-gray-50 border-0 shadow-sm mt-10">
          <h2 className="text-xl font-bold mb-3">Get a Free Consultation</h2>
          <p className="text-gray-600">
            Schedule a 30-minute call with our Agentforce experts to discuss your specific needs and how we can help.
          </p>
        </Card>

        {/* HubSpot Meetings Embed */}
          <div className="mt-10 rounded-lg">
            <div className="h-[900px]"> 
              <iframe
                src="https://outlook.office.com/book/RepozAIIntro@repoz.ai/?ismsaljsauthenabled"
                width="100%"
                height="100%"
                scrolling="yes"
                style={{ border: 0 }}
                title="Book a Consultation"
              ></iframe>
            </div>
          </div>

      </main>
      <Footer />
    </div>
  );
};

export default ContactForm;
