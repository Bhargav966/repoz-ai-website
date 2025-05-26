import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { CalendarDays, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

declare global {
  interface Window {
    hbspt?: any;
  }
}

interface MeetingFormProps {
  isOpen?: boolean;
  onClose?: () => void;
  minimal?: boolean;
}

const MeetingForm = ({ isOpen, onClose, minimal = false }: MeetingFormProps) => {
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = '//js-na2.hsforms.net/forms/embed/v2.js';
      script.type = 'text/javascript';
      script.charset = 'utf-8';
      script.onload = () => {
        if (window.hbspt) {
          window.hbspt.forms.create({
            portalId: '242872722',
            formId: '1c3aebf1-8776-41f7-864c-43d84b903e62',
            region: 'na2',
            target: '#hubspotFormContainer',
          });
        }
      };
      document.body.appendChild(script);
    } 
  }, [isOpen]);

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
        <div id="hubspotFormContainer" />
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
            {/* Embedded HubSpot form goes here */}
            <div id="hubspotFormContainer" className="min-h-[300px]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MeetingForm;
