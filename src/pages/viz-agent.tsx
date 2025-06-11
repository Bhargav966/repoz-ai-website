
import Navbar from '@/components/viz-agent/Navbar';
import LeftSide from '@/components/viz-agent/LeftSide';
import RightSide from '@/components/viz-agent/RightSide';
import * as React from 'react';
import TryForFreeRedirectButton from '@/components/home/BackButton';
import LayoutHeader from '@/components/layout/header';
import { useEffect, useState } from 'react';
import ContactFormModal from '@/components/common/ContactForm';

declare module 'react' {
  interface StyleHTMLAttributes<T> extends React.HTMLAttributes<T> {
    jsx?: boolean;
    global?: boolean;
  }
}

const VizAgentIndex = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const shouldShow = sessionStorage.getItem('showContactFormAfterNavigation');
    if (shouldShow === 'true') {
      console.log('Showing contact form after navigation to Viz Agent with 3 second delay');
      
      // Set a 3-second delay before showing the modal
      const timer = setTimeout(() => {
        setModalOpen(true);
      }, 2000);

      // Cleanup timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, []);

  const handleFormSuccess = () => {
    console.log('Form submitted successfully, closing modal');
    setModalOpen(false);
  };

  return (
    <div>
      <LayoutHeader />
      
      <main className="container py-[5%] px-4 ">
        <LeftSide />
        <RightSide />
      </main>
      
      {/* ... keep existing code (global styles) */}
      <style jsx global>{`
        /* Reset and Base Styles */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
            Ubuntu, Cantarell, sans-serif;
          background-color: white;
          line-height: 1.5;
        }

        /* Navbar Styles */
        .navbar {
          background-color: white;
          padding: 1rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-left: -4%;
          margin-bottom: 2%;
          margin-top: -4%;
        }
        .nav-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .nav-left .icon {
          width: 2rem;
          height: 2rem;
          color: #3b82f6;
        }
        .nav-left .blue-logo {
          color: #3b82f6;
        }
        .sign-in-btn {
          background-color: #3b82f6;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        .sign-in-btn:hover {
          background-color: #2563eb;
        }

        /* Main Container */
        .container {
          display: flex;
          height: calc(100vh - 4rem);
        }

        /* Left Side */
        .left-side {
          width: 50%;
          padding: 2rem;
        }
        .hero-content {
          margin-bottom: 2rem;
        }
        .hero-content h1 {
          font-size: 2rem;
          font-weight: bold;
          line-height: 1.2;
          margin-bottom: 1rem;
        }
        .highlight {
          color: #3b82f6;
        }
        .hero-content h3 {
          color: rgb(75, 85, 99);
          font-size: 1.125rem;
          font-weight: normal;
        }
        .ordered li {
          width: fit-content;
        }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .feature-card {
          background-color: white;
          padding: 1.5rem;
          border-radius: 0.75rem;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .feature-card .icon {
          width: 2rem;
          height: 2rem;
          color: #3b82f6;
          margin-bottom: 1rem;
        }
        .feature-card h3 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
        }
        .feature-card p {
          color: rgb(75, 85, 99);
          font-size: 0.875rem;
        }
        li {
          margin-left: 15px;
          line-height: 30px;
          color: rgb(75, 85, 99);
        }

        /* Right Side */
        .right-side {
          width: 50%;
          padding: 2rem;
          height: 786px;
        }
        .upload-container {
          background-color: white;
          padding: 2rem;
          border-radius: 0.75rem;
          height: 100%;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .format-select {
          background-color: #374151;
          color: white;
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          width: auto;
        }
        .upload-box {
          border: 2px dashed blue;
          border-radius: 0.75rem;
          padding: 2rem;
          text-align: center;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .upload-box:hover {
          border-color: #3b82f6;
        }
        .upload-text {
          margin-bottom: 0.5rem;
        }
        .upload-subtext {
          color: rgb(75, 85, 99);
          font-size: 0.875rem;
        }
        .description-container {
          margin-top: 1.5rem;
        }
        .selected-file {
          color: rgb(75, 85, 99);
          margin-bottom: 1rem;
        }
        .data-set {
          text-decoration: none;
          color: #2563eb;
          font-weight: 600;
          font-size: 22px;
          margin-left: 28%;
          position: relative;
          top: 10px;
        }

        /* Textarea and Button */
        .textarea-wrapper {
          margin-bottom: 1.5rem;
        }
        .textarea-wrapper label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }
        textarea {
          width: 100%;
          min-height: 120px;
          padding: 1rem;
          background-color: white;
          border: none;
          border-radius: 0.5rem;
          color: white;
          resize: none;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        textarea:focus {
          outline: 2px solid #3b82f6;
        }
        .generate-btn {
          width: 100%;
          padding: 0.75rem;
          background-color: white;
          color: black;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background-color 0.2s;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .generate-btn:disabled {
          background-color: white;
          cursor: not-allowed;
        }
        .generate-btn:not(:disabled):hover {
          background-color: #2563eb;
        }
        .desc-title {
          margin-top: 20px;
        }
        .ordered-list {
          margin-top: 10px;
          width: fit-content;
          word-spacing: normal;
          font-size: 15px;
          list-style: none;
        }

        /* Loader Styles */
        .loader-container {
          background-color: white;
          padding: 2rem;
          border-radius: 0.75rem;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .stages-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 800px;
          padding: 2rem;
        }
        .loader-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          width: 120px;
        }
        .loader-stage .icon {
          width: 3rem;
          height: 3rem;
          margin-bottom: 1rem;
        }
        .loader-stage p {
          font-size: 0.875rem;
          margin-top: 1rem;
        }
        .connector-line {
          flex: 1;
          height: 2px;
          background-color: #ccc;
          margin: 0 1rem;
        }
        .loader-stage.completed .icon,
        .loader-stage.completed .stage-label {
          color: #10b981;
        }
        .blink-animation {
          animation: blink 1.5s linear infinite;
        }
        @keyframes blink {
          0% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.1);
      opacity: 0.7;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
        }
        .completion-message {
          text-align: center;
          margin-top: 2rem;
        }
        .completion-message h2 {
          color: #3b82f6;
          margin-bottom: 0.5rem;
        }
        .completion-message p {
          color: rgb(75, 85, 99);
        }
        .radio-group {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          align-items: center;
        }
        .radio-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: rgb(75, 85, 99);
          cursor: not-allowed;
        }
        .radio-label input[type="radio"] {
          margin: 0;
          cursor: not-allowed;
        }
        .radio-label input[type="radio"]:checked + span {
          color: #3b82f6;
        }
        .radio-label input[type="radio"]:disabled + span {
          color: #6b7280;
        }
        
      `}</style>

      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
};

export default VizAgentIndex;
