// ContactFormModal.tsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { X, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void; // Kept for potential parent-side logic, but navigation/sessionStorage is handled here now
  redirectUrl: string;
}

const ContactFormModal: React.FC<ContactFormModalProps> = ({ isOpen, onClose, onSuccess , redirectUrl }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset form state when modal opens/closes
  useEffect(() => {
      if (isOpen) {
          // Reset form only when it opens, not when it closes after submission
          if (!isSubmitted) {
               setFormData({
                  name: "",
                  email: "",
                  message: "",
                  company: ""
               });
               setIsSubmitted(false); // Ensure submitted state is false on fresh open
          }
      }
  }, [isOpen]); // Depend only on isOpen

  // Handle navigation after successful submission
  useEffect(() => {
    if (isSubmitted && redirectUrl) {
      // Set the flag in sessionStorage AFTER successful submission
      sessionStorage.setItem('hasSubmittedContactForm', 'true');

      // Call the parent's onSuccess if needed (e.g., to close modal)
      onSuccess && onSuccess();

      // Navigate after a short delay
      const timer = setTimeout(() => {
        navigate(redirectUrl);
      }, 1000); // Delay navigation slightly to allow user to see thank you message
      return () => clearTimeout(timer); // Cleanup timeout
    }
  }, [isSubmitted, redirectUrl, navigate, onSuccess]); // Added onSuccess to dependencies

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(
        "https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/repoz-main-website/contact",
        {
          method: "POST",
          headers: {
            'Accept': "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            company: formData.company || "" // Ensure it’s always a string
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Server responded with ${response.status}`);
      }

      // Success
      await response.json(); // Consume the response body
      toast.success("Message sent! We'll get back to you soon.");
      setIsSubmitted(true); // This state change will trigger the useEffect for navigation

    } catch (err: any) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // If modal is not open, don't render anything
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {/* The AnimatePresence check should happen outside the main return if using `if (!isOpen) return null;` */}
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
            className="glass-card rounded-xl p-6 max-w-md w-full mx-auto shadow-medium"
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
            {isSubmitted ? (
              <div className="text-center space-y-4">
                <h4 className="text-lg font-semibold">
                  Thank you for contacting us! Redirecting...
                </h4>
                 {/* You could add a spinner or progress bar here if desired */}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-white/50 border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john.doe@company.com"
                    required
                    className="bg-white/50 border-gray-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={4}
                    required
                    className="bg-white/50 border-gray-200"
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] hover:from-[#0056b3] hover:to-[#007BFF] transition-all text-white font-medium shadow-[0px_4px_30px_rgba(10,122,254,1.0)] rounded-full px-6 py-3 w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Try For Free"}
                </Button>
                <p className="text-center text-xs text-gray-500 mt-4">
                  We'll get back to you within 24 hours.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
    </AnimatePresence>
  );
};

export default ContactFormModal;