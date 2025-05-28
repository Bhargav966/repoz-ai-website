
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const demos = [
  {
    id: 1,
    title: "Tableau Server to Cloud Migration",
    videoUrl: "https://www.youtube.com/embed/VIDEO1",
    description: [
      "Learn how our solution facilitates a smooth and efficient migration of your Tableau Server to the cloud.",
      "With our robust processes, we ensure data integrity every step of the way.",
      "Experience minimal downtime and seamless transition to your new environment."
    ],
  },
  {
    id: 2,
    title: "MicroStrategy to Power BI Migration",
    videoUrl: "https://www.youtube.com/embed/VIDEO2",
    description: [
      "Discover the steps involved in migrating from MicroStrategy to Power BI with our comprehensive demo.",
      "We demonstrate how we handle data transformation for maximum accuracy.",
      "See our unique approach to efficient report conversion and testing."
    ],
  },
  {
    id: 3,
    title: "Business Objects to Google Looker",
    videoUrl: "https://www.youtube.com/embed/VIDEO3",
    description: [
      "Watch our demo showcasing the migration process from SAP BusinessObjects to Google Cloud.",
      "Unlock the benefits of scalability and advanced analytics in your new BI platform.",
      "See how our tools streamline data integration and dashboard rebuilding."
    ],
  },
  {
    id: 4,
    title: "QlikView to Microsoft Power BI Analytics Platform",
    videoUrl: "https://www.youtube.com/embed/VIDEO4",
    description: [
      "Explore the migration journey from QlikView to a modern analytics platform.",
      "We focus on enhanced feature adoption for better business intelligence.",
      "Observe improved performance, faster insights, and smooth user experience."
    ],
  },
  {
    id: 5,
    title: "Cognos to Cloud Analytics Service",
    videoUrl: "https://www.youtube.com/embed/VIDEO5",
    description: [
      "See how to migrate your IBM Cognos environment to a cloud-based analytics service.",
      "Leverage the latest advancements in data visualization for your organization.",
      "Benefit from easier maintenance and access to cutting-edge analysis features."
    ],
  },
  {
    id: 6,
    title: "Excel-Based Reporting to Automated BI",
    videoUrl: "https://www.youtube.com/embed/VIDEO6",
    description: [
      "Discover how to transition from manual Excel-based reporting to a fully automated BI system.",
      "Gain more accurate and timely insights with streamlined data pipelines.",
      "Transform your reporting for real-time visibility and effortless sharing."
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
