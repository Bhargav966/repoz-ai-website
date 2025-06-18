// src/pages/PowerBIViewer.tsx
import React from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const PowerBIViewer = () => {
  const reportUrl =
    "https://app.powerbi.com/view?r=eyJrIjoiYTczNDZkMDItZjRkYy00YzU0LWEyODktNmIyZTliNmVmZWFlIiwidCI6ImIwYmI0YjUyLTU4ZDEtNGQwZC1iOWZkLWQ4NTI2MjFlMjJkZCJ9";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow mt-[8%] mb-[5%] px-0 bg-white">
        <div className="w-full">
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
