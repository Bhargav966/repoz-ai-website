import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, MessageSquare } from "lucide-react";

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
  useEffect(() => {
    if (!isOpen) return;

    // Clear previous form content
    const container = document.getElementById("hubspot-form");
    if (container) container.innerHTML = "";

    const loadForm = () => {
      if ((window as any).hbspt) {
        (window as any).hbspt.forms.create({
          portalId: "242872722",
          formId: "1c3aebf1-8776-41f7-864c-43d84b903e62",
          region: "na2",
          target: "#hubspot-form",

          // Prevent auto-fill of user data
          options: {
            prefill: false,
          },

          // Optional: handle success callback
          onFormSubmitted: () => {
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
      script.type = "text/javascript";
      script.async = true;
      script.onload = loadForm;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [isOpen, onSuccess, redirectUrl]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-[120px]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="glass-card rounded-xl p-6 max-w-md w-full mx-auto shadow-medium bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <MessageSquare className="h-5 w-5 text-repoz-blue mr-2" />
              <h3 className="text-xl font-semibold">Contact Us</h3>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 rounded-full"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* HubSpot form embed target */}
          <div id="hubspot-form" className="mt-4" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ContactFormModal;
