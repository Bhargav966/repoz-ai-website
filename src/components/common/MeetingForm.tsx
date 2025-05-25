import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from 'sonner';
import { CalendarDays, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MeetingFormProps {
  isOpen?: boolean;
  onClose?: () => void;
  minimal?: boolean;
}

const MeetingForm = ({ isOpen, onClose, minimal = false }: MeetingFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            company: formData.company
          })
        }
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      toast.success("Meeting request submitted successfully! We'll contact you soon.");
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
      });
      if (onClose) onClose();
    } catch (error) {
      toast.error('Something went wrong. Please try again later.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (minimal) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-lg p-6 max-w-md mx-auto"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <CalendarDays className="h-5 w-5 text-repoz-blue mr-2" />
            <h3 className="text-xl font-semibold">Request a Meeting</h3>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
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
              placeholder="your.email@company.com"
              required
              className="bg-white/50 border-gray-200"
            />
          </div>
          <Button 
            type="submit" 
            className="w-full bg-repoz-blue hover:bg-repoz-dark-blue transition-colors duration-300"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Request Meeting"}
          </Button>
        </form>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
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
                <CalendarDays className="h-5 w-5 text-repoz-blue mr-2" />
                <h3 className="text-xl font-semibold">Schedule a Meeting with Our Experts</h3>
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
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                  required
                  className="bg-white/50 border-gray-200"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or requirements..."
                  rows={3}
                  className="bg-white/50 border-gray-200"
                />
              </div>
              <Button 
                type="submit" 
                className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
                hover:from-[#0056b3] hover:to-[#007BFF] 
                transition-all text-white font-medium 
                shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
                rounded-full px-6 py-3 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Request Meeting"}
              </Button>
              <p className="text-center text-xs text-gray-500 mt-4">
                We'll get back to you within 24 hours to schedule a meeting.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MeetingForm;
