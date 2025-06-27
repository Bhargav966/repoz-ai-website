import React, { useEffect, useRef, useState } from 'react';

const ContactSection = () => {
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//js-na2.hsforms.net/forms/embed/v2.js';
    script.type = 'text/javascript';
    script.charset = 'utf-8';
    script.onload = () => {
      // @ts-ignore
      if (window.hbspt) {
        // @ts-ignore
        window.hbspt.forms.create({
          portalId: '242872722',
          formId: '1c3aebf1-8776-41f7-864c-43d84b903e62',
          region: 'na2',
          target: '#hubspot-form'
        });
      }
    };
    document.body.appendChild(script);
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
    <section id="contact" className="py-20 bg-background">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">Ready to get started?</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto">
              Let's discuss how our AI agent implementation services can accelerate your digital transformation journey
            </p>
          </div>

          <div className="glass-card p-6 md:p-8 rounded-xl border border-white/10">
            {/* HubSpot form will be rendered here */}
            <div id="hubspot-form" ref={formRef}></div>
            {/* <form onSubmit={handleSubmit}>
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
