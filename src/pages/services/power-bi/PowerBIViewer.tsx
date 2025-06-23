import React from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const PowerBIViewer = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const reportUrl = queryParams.get("src");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow  mt-[8%] mb-[5%] px-0 bg-white flex items-center justify-center">
        <div className="w-full max-w-6xl mx-auto">
          <iframe
            src={reportUrl}
            title="Power BI Report"
            allowFullScreen
            className="w-full h-[80vh] border-none rounded-xl shadow-lg"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PowerBIViewer;
