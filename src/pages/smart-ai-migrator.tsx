// BigratorIndex.tsx
import React, { useState, useEffect } from 'react';
import Header from '@/components/bigrator/Header';
import MigrationTool from '@/components/bigrator/MigrationTool';
import LayoutHeader from '@/components/layout/header';
import ContactFormModal from '@/components/common/ContactForm';

const BigratorIndex: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  
    useEffect(() => {
      const shouldShow = sessionStorage.getItem('showContactFormAfterNavigation');
      if (shouldShow === 'true') {
        console.log('Showing contact form after navigation to Viz Agent with 3 second delay');
        
        // Set a 3-second delay before showing the modal
        const timer = setTimeout(() => {
          setModalOpen(true);
        }, 3000);
  
        // Cleanup timer if component unmounts
        return () => clearTimeout(timer);
      }
    }, []);
  
    const handleFormSuccess = () => {
      console.log('Form submitted successfully, closing modal');
      setModalOpen(false);
    };

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <LayoutHeader />
      <Header />
      <main className="flex-1 py-[75px]">
        <MigrationTool />
      </main>
      <footer className="bg-white p-3 text-center text-sm text-gray-500 border-t border-gray-200">
        &copy; {new Date().getFullYear()} REPOZ.AI. All rights reserved.
      </footer>
      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
};

export default BigratorIndex;
