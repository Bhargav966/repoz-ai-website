import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";

const TableauViewer = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const embedUrl = queryParams.get("src");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!embedUrl || !containerRef.current) return;

    containerRef.current.innerHTML = "";

    const match = embedUrl.match(/views\/([^/]+)\/([^/?]+)/);
    if (!match) {
      console.error("Invalid Tableau embed URL format");
      return;
    }

    const [, workbookId, viewName] = match;
    const vizId = `viz${Date.now()}`;

    const placeholder = document.createElement("div");
    placeholder.className = "tableauPlaceholder";
    placeholder.id = vizId;
    placeholder.style.position = "relative";
    placeholder.style.width = "100%";
    placeholder.style.height = "85vh"; 

    const objectEl = document.createElement("object");
    objectEl.className = "tableauViz";
    objectEl.style.width = "100%";
    objectEl.style.height = "100%";

    const params = {
      host_url: "https%3A%2F%2Fpublic.tableau.com%2F",
      embed_code_version: "3",
      site_root: "",
      name: `${workbookId}/${viewName}`,
      tabs: "no",
      toolbar: "yes",
      animate_transition: "yes",
      display_static_image: "yes",
      display_spinner: "yes",
      display_overlay: "yes",
      display_count: "yes",
      language: "en-US",
    };

    Object.entries(params).forEach(([key, value]) => {
      const p = document.createElement("param");
      p.name = key;
      p.value = value;
      objectEl.appendChild(p);
    });

    placeholder.appendChild(objectEl);
    containerRef.current.appendChild(placeholder);

    const script = document.createElement("script");
    script.src = "https://public.tableau.com/javascripts/api/viz_v1.js";
    placeholder.appendChild(script);
  }, [embedUrl]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow mt-[8%] mb-[5%] px-4 bg-white">
        <div className="w-full max-w-7xl mx-auto">
          <div
            ref={containerRef}
            className="w-full min-h-[600px] flex items-center justify-center"
            style={{ minHeight: "80vh" }} 
          >
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TableauViewer;
