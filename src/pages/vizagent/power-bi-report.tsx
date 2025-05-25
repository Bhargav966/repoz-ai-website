import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PowerBIEmbed } from "@/components/viz-agent/PowerBIEmbed";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const PowerBiReportIndex = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  // Extract POST data sent to the intermediate page
  const queryParams = new URLSearchParams(window.location.search);
  const embedUrl = queryParams.get("embed_url");
  const reportId = queryParams.get("report_id");
  const accessToken = queryParams.get("access_token");
  const config = queryParams.get("config") ? JSON.parse(queryParams.get("config")) : [];

  if (!embedUrl || !reportId || !accessToken) {
    return (
      <div>
        <h1>Invalid report data</h1>
        <p>Please return to the dashboard creation page and try again.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b py-4 px-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Power BI Report</h1>
        <Button onClick={() => navigate(-1)} className="mb-4 inline-flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>
      </header>
      <main className="flex-1 p-6">
        <div className="bg-white rounded-lg shadow-md h-[calc(100vh-140px)]">
        <PowerBIEmbed
          embedUrl={embedUrl}
          reportId={reportId}
          accessToken={accessToken}
          config={config}
        />
        </div>
      </main>
    </div>
  );
  
};

export default PowerBiReportIndex;

