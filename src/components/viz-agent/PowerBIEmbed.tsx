
import React, { useEffect, useRef } from 'react';
import { usePowerBI } from '@/hooks/usePowerBI';

interface PowerBIEmbedProps {
  embedUrl: string;
  reportId: string;
  accessToken: string;
  config: any[];
}

export const PowerBIEmbed: React.FC<PowerBIEmbedProps> = ({
  embedUrl,
  reportId,
  accessToken,
  config,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    embedReport,
    report,
    createAuthoringPage,
    createVisualProg,
    authoringPage
  } = usePowerBI(containerRef);

  // First embed the report
  useEffect(() => {
    if (embedUrl && reportId && accessToken) {
      console.log("Attempting to embed Power BI report...");
      embedReport(embedUrl, reportId, accessToken);
    }
  }, [embedUrl, reportId, accessToken, embedReport]);

  // Then create authoring page once report is available
  useEffect(() => {
    const setupAuthoringPage = async () => {
      if (report) {
        console.log("Report is available, creating authoring page...");
        try {
          await createAuthoringPage("NewPage");
        } catch (error) {
          console.error("Error creating authoring page:", error);
        }
      }
    };

    setupAuthoringPage();
  }, [report, createAuthoringPage]);

  // Finally create visuals once authoring page is ready
  useEffect(() => {
    const createVisuals = async () => {
      if (authoringPage && config && config.length > 0) {
        console.log("Authoring page is available, creating visuals...");
        try {
          for (const cfg of config) {
            await createVisualProg(cfg);
          }
          console.log("All visuals created successfully");
        } catch (error) {
          console.error("Error creating visuals:", error);
        }
      }
    };

    createVisuals();
  }, [authoringPage, config, createVisualProg]);

  return (
    <div className="w-full h-full flex flex-col">
      <div ref={containerRef} className="w-full h-full flex-1" />
    </div>
  );
};
