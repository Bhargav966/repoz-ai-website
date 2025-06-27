import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare } from "lucide-react";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  redirectUrl?: string;
  onSuccess?: () => void;
}

const ContactFormModal: React.FC<ContactFormModalProps> = ({
  isOpen,
  onClose,
  redirectUrl,
  onSuccess,
}) => {
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    if (!isOpen) return;

    const container = document.getElementById("hubspot-form");
    if (container) container.innerHTML = "";

    const loadForm = () => {
      const alreadyLoaded = document.querySelector("#hubspot-form iframe");
      if (alreadyLoaded) return;

      if ((window as any).hbspt) {
        (window as any).hbspt.forms.create({
          portalId: "242872722",
          formId: "1c3aebf1-8776-41f7-864c-43d84b903e62",
          region: "na2",
          target: "#hubspot-form",
          options: { prefill: false },
          onFormSubmitted: () => {
            sessionStorage.setItem('hasSubmittedContactForm', 'true');
            sessionStorage.removeItem('showContactFormAfterNavigation');
            sessionStorage.removeItem('currentPageTitle');
            if (onSuccess) onSuccess();
            if (redirectUrl) window.location.href = redirectUrl;
          },
        });
      }
    };

    const existingScript = document.querySelector(
      'script[src="//js-na2.hsforms.net/forms/embed/v2.js"]'
    ) as HTMLScriptElement;

    if (existingScript) {
      loadForm();
    } else {
      const script = document.createElement("script");
      script.src = "//js-na2.hsforms.net/forms/embed/v2.js";
      script.async = true;
      script.onload = loadForm;
      document.body.appendChild(script);
      return () => {
        document.body.removeChild(script);
      };
    }
  }, [isOpen, onSuccess, redirectUrl]);

  if (!isOpen) return null;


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
  //     setTimeout(() => {
  //     if (onSuccess) onSuccess();
  //     if (redirectUrl) window.location.href = redirectUrl;
  //   }, 500);
  //   } catch (error) {
  //     console.error("Form submission failed:", error);
  //   }
  // };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-start justify-center p-4"
        
      >

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="glass-card rounded-xl p-6 max-w-md w-full mx-auto shadow-medium bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6 ">
            <div className="flex items-center">
              <MessageSquare className="h-5 w-5 text-repoz-blue mr-2" />
              <h3 className="text-xl font-semibold">Contact Us</h3>
            </div>
          </div>
          <div id="hubspot-form" className="mt-4" />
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
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ContactFormModal;
