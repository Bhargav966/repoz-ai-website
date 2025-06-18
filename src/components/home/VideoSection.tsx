
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const demos = [
  {
    id: 1,
    title: "Dashboard Agent",
    videoUrl: "https://www.youtube.com/embed/S_OOi4LPLoY",
    description: [
      "AI Agent that generates optimized data models,applies relevant visual best practices,and builds dashboards in Power BI or Tableau,complete with filters,KPIs,and interactive visuals.",
      "Explore how Dashboard Agent uses metadata and semantic layer understanding to accelerate development cycles.",
      "See a live example of how business logic is automatically interpreted and transformed into actionable dashboards."
    ],
  },
  {
    id: 2,
    title: "Tableau Server to Cloud Migration",
    videoUrl: "https://www.youtube.com/embed/U89IAkNkrFY",
    description: [
      "Tableau Cloud Migration empowers organizations to scale analytics effortlessly with faster updates,simplified governance,and reduced infrastructure overhead.",
      "Our demo walks through user migration, workbook republishing, and permission mapping using automation tools.",
      "Learn how our migration framework ensures seamless continuity by automating extract refresh scheduling and maintaining user access enabling your teams to stay productive without disruption."
    ],
  },
  {
    id: 3,
    title: "Tableau to Power BI Migration",
    videoUrl: "https://www.youtube.com/embed/KGwmL3aVpWo",
    description: [
      "Achieve up to 75% automation,reduce manual effort, and ensure high accuracy with fine-turned LLM trained on 30k+ calculation patterns.",
      "Explore our seamless validation and testing steps that guarantee functional and visual parity between platforms."
    ],
  },
  {
    id: 4,
    title: "Qlik to Microsoft Power BI Analytics Platform",
    videoUrl: "https://www.youtube.com/embed/3_6QMy2kPZo",
    description: [
      "Achieve up to 75% automation,reduce manual effort, and ensure high accuracy with fine-turned LLM trained on 25k+ calculation patterns.",
      "Watch how we extract Qlik's scripting logic and transform it into DAX and Power Query without losing intent.",
      "Gain insights into how your dashboards retain full interactivity and responsiveness post-migration."
    ],
  },
  {
    id: 5,
    title: "Cognos to Tableau Migration",
    videoUrl: "https://www.youtube.com/embed/jqDhpPtWW5g",
    description: [
      "Achieve up to 75% automation,reduce manual effort, and ensure high accuracy with fine-turned LLM trained on 5k+ calculation patterns.",
      "Discover how we convert Cognos reports, prompts, and data modules into Tableau’s intuitive worksheet and dashboard structure.",
      "Understand how our process ensures metadata consistency and enables advanced Tableau interactivity features."
    ],
  },
  {
    id: 6,
    title: "LineageX",
    videoUrl: "https://www.youtube.com/embed/jeD0xGFnEvE",
    description: [
      "LineageX delivers unparalleled clarity into your BI ecosystem,precisely charting the full calculation lineage of all your reports.",
      "Track data dependencies across sources, models, and reports with intelligent mapping — empowering teams to perform root cause analysis, impact assessments, and audit trails with confidence.",
      "Transform your reporting for real-time visibility and effortless sharing."
    ],
  },
  {
    id: 7,
    title: "Instant Estimator",
    videoUrl: "https://www.youtube.com/embed/sDkGkYO4mxs",
    description: [
      "Instant Estimator is an AI-powered tool that rapidly analyzes your existing BI environment to estimate migration effort, complexity, and timelines with high precision.",
      "Learn how Instant Estimator analyzes metadata, sizing complexity, and transformation rules instantly for effort estimation.",
      "See how this tool accelerates planning, reduces discovery time, and improves scoping accuracy for enterprise BI modernization."
    ],
  },
];

const DemoPage = () => {
  const [selectedDemo, setSelectedDemo] = useState(demos[0]);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const [sidebarHeight, setSidebarHeight] = useState(0);

  useEffect(() => {
    if (sidebarRef.current) {
      setSidebarHeight(sidebarRef.current.offsetHeight);
    }
  }, []);

  useEffect(() => {
    if (sidebarRef.current) {
      const observer = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setSidebarHeight(entry.contentRect.height);
        }
      });
      observer.observe(sidebarRef.current);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <section id="demo-page" className="py-[3%] bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="ml-[45%] text-sm font-medium  mb-8 text-center bg-repoz-light-blue text-repoz-blue rounded-full px-4 py-1.5 w-[150px]">
          Our Demos
        </h1>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Sidebar: Demo List */}
          <div
            ref={sidebarRef}
            className="w-full md:w-1/5 overflow-y-auto max-h-screen h-[430px]"
          >
            <ul className="space-y-4">
              {demos.map((demo) => (
                <li
                  key={demo.id}
                  className={`p-4 border rounded cursor-pointer transition-colors ${
                    selectedDemo.id === demo.id
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-white border-gray-200 hover:bg-blue-50"
                  }`}
                  onClick={() => setSelectedDemo(demo)}
                >
                  {demo.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Demo Details and Video */}
          <div
            className="w-full md:w-4/5 flex flex-col gap-4"
            style={{ minHeight: `${sidebarHeight}px` }}
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-full md:w-1/3 p-6 border rounded bg-white shadow-md">
                <h2 className="text-xl font-semibold mb-3">
                  {selectedDemo.title}
                </h2>
                <div className="text-gray-700 space-y-3">
                  {selectedDemo.description.map((para: string, idx: number) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
              {/* Right part of the right side: Video */}
              <div className="w-full md:w-2/3 relative rounded-xl overflow-hidden shadow-lg border border-gray-200">
                <div className="aspect-video bg-gray-100 w-full">
                  <iframe
                    className="w-full h-full"
                    src={selectedDemo.videoUrl}
                    title={selectedDemo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ minHeight: "420px" }}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoPage;
