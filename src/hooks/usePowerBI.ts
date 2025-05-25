import { useRef, useState, useCallback, RefObject, useEffect } from 'react';

// Extend the Window interface to include powerbi and powerbi-client
declare global {
  interface Window {
    powerbi: any;
    "powerbi-client": any;
    lastCreatedVisual: any; // Keeping this as per original code, but note it uses global state
  }
}

// Types for PowerBI configuration objects
export interface VisualConfig {
  visualType: string;
  dimensions: {
    width: number;
    height: number;
  };
  position: {
    x: number;
    y: number;
    z: number;
  };
  title?: {
    text: string;
    fontSize?: number;
    fontColor?: any; 
    alignment?: any; 
  };
}

export interface DataSet {
  role: string; // The logical role you assign (e.g., "Category", "Sales Value")
  table?: string;
  column?: string;
  schema?: string;
  [key: string]: any; // Allow additional properties if needed
}

export interface VisualProperties {
  tooltip?: {
    visible?: boolean;
    valueColor?: string;
    labelColor?: string;
    textSize?: number;
    fontFamily?: string;
    backgroundColor?: string;
    transparency?: number;
  };
  background?: {
    visible?: boolean;
    color?: string;
    transparency?: number;
  };
  visualHeader?: {
    visible?: boolean;
    backgroundColor?: string;
    border?: string;
    transparency?: number;
    iconColor?: string;
  };
  border?: {
    visible?: boolean;
    color?: string;
    radius?: number;
  };
  lockAspect?: {
    enabled?: boolean;
  };
  title?: {
    visible?: boolean;
    alignment?: string;
    fontColor?: string;
    textSize?: number;
    fontFamily?: string;
    backgroundColor?: string;
    titleText?: string;
  };
  legend?: {
    visible?: boolean;
    position?: string;
  };
  dataLabels?: {
    visible?: boolean;
  };
  categoryAxis?: {
    visible?: boolean;
  };
  valueAxis?: {
    visible?: boolean;
  };
  // Add other potential visual properties here as needed
  [propertyName: string]: any; // Allow arbitrary properties for flexibility
}

export interface PowerBIConfig {
  visualConfig: VisualConfig;
  dataSets: DataSet[];
  visualProperties?: VisualProperties;
}

export const usePowerBI = (containerRef: RefObject<HTMLDivElement>) => {
  const [report, setReport] = useState<any>(null);
  const [authoringPage, setAuthoringPage] = useState<any>(null);
  // We will manage the last created visual internally, avoiding window global if possible
  const [lastCreatedVisualState, setLastCreatedVisualState] = useState<any>(null);
  const [isReportReady, setIsReportReady] = useState(false);

  // Create refs for tracking promises
  const reportLoadedRef = useRef<{ promise: Promise<void>; resolve: () => void }>();
  const reportRenderedRef = useRef<{ promise: Promise<void>; resolve: () => void }>();

  // Initialize promise refs if they don't exist
  useEffect(() => {
    if (!reportLoadedRef.current) {
      let resolveLoaded!: () => void;
      const loadedPromise = new Promise<void>((resolve) => {
        resolveLoaded = resolve;
      });
      reportLoadedRef.current = {
        promise: loadedPromise,
        resolve: resolveLoaded,
      };
    }

    if (!reportRenderedRef.current) {
      let resolveRendered!: () => void;
      const renderedPromise = new Promise<void>((resolve) => {
        resolveRendered = resolve;
      });
      reportRenderedRef.current = {
        promise: renderedPromise,
        resolve: resolveRendered,
      };
    }
  }, []);

  // Effect to clear state when containerRef or report changes
  useEffect(() => {
    return () => {
      // Clean up state when the component unmounts or report changes
      setReport(null);
      setAuthoringPage(null);
      setLastCreatedVisualState(null);
      setIsReportReady(false);

      // Re-initialize promise refs for the next embed
      let resolveLoaded!: () => void;
      const loadedPromise = new Promise<void>((resolve) => {
        resolveLoaded = resolve;
      });
      reportLoadedRef.current = {
        promise: loadedPromise,
        resolve: resolveLoaded,
      };

      let resolveRendered!: () => void;
      const renderedPromise = new Promise<void>((resolve) => {
        resolveRendered = resolve;
      });
      reportRenderedRef.current = {
        promise: renderedPromise,
        resolve: resolveRendered,
      };
    };
  }, [containerRef]); // Depend on containerRef to reset when it potentially changes


  const setExtendedVisualProperties = useCallback(async (visual: any, propertiesConfig: VisualProperties) => {
    try {
      if (!visual) {
        console.error("Cannot set properties: Visual is undefined");
        return;
      }

     
      const propertySetters = [
        // Tooltip properties
        { selector: { objectName: "tooltip", propertyName: "visible" }, value: propertiesConfig.tooltip?.visible },
        { selector: { objectName: "tooltip", propertyName: "valueColor" }, value: propertiesConfig.tooltip?.valueColor },
        { selector: { objectName: "tooltip", propertyName: "labelColor" }, value: propertiesConfig.tooltip?.labelColor },
        { selector: { objectName: "tooltip", propertyName: "textSize" }, value: propertiesConfig.tooltip?.textSize },
        { selector: { objectName: "tooltip", propertyName: "fontFamily" }, value: propertiesConfig.tooltip?.fontFamily },
        { selector: { objectName: "tooltip", propertyName: "backgroundColor" }, value: propertiesConfig.tooltip?.backgroundColor },
        { selector: { objectName: "tooltip", propertyName: "transparency" }, value: propertiesConfig.tooltip?.transparency },
        // Background properties
        { selector: { objectName: "background", propertyName: "visible" }, value: propertiesConfig.background?.visible },
        { selector: { objectName: "background", propertyName: "color" }, value: propertiesConfig.background?.color },
        { selector: { objectName: "background", propertyName: "transparency" }, value: propertiesConfig.background?.transparency },
        // Visual header properties
        { selector: { objectName: "visualHeader", propertyName: "visible" }, value: propertiesConfig.visualHeader?.visible },
        { selector: { objectName: "visualHeader", propertyName: "backgroundColor" }, value: propertiesConfig.visualHeader?.backgroundColor },
        { selector: { objectName: "visualHeader", propertyName: "border" }, value: propertiesConfig.visualHeader?.border },
        { selector: { objectName: "visualHeader", propertyName: "transparency" }, value: propertiesConfig.visualHeader?.transparency },
        { selector: { objectName: "visualHeader", propertyName: "iconColor" }, value: propertiesConfig.visualHeader?.iconColor },
        // Border properties
        { selector: { objectName: "border", propertyName: "visible" }, value: propertiesConfig.border?.visible },
        { selector: { objectName: "border", propertyName: "color" }, value: propertiesConfig.border?.color },
        { selector: { objectName: "border", propertyName: "radius" }, value: propertiesConfig.border?.radius },
        // Lock Aspect
        { selector: { objectName: "lockAspect", propertyName: "enabled" }, value: propertiesConfig.lockAspect?.enabled },
        // Title properties
        { selector: { objectName: "title", propertyName: "visible" }, value: propertiesConfig.title?.visible },
        { selector: { objectName: "title", propertyName: "alignment" }, value: propertiesConfig.title?.alignment },
        { selector: { objectName: "title", propertyName: "fontColor" }, value: propertiesConfig.title?.fontColor },
        { selector: { objectName: "title", propertyName: "textSize" }, value: propertiesConfig.title?.textSize },
        { selector: { objectName: "title", propertyName: "fontFamily" }, value: propertiesConfig.title?.fontFamily },
        { selector: { objectName: "title", propertyName: "backgroundColor" }, value: propertiesConfig.title?.backgroundColor },
        { selector: { objectName: "title", propertyName: "titleText" }, value: propertiesConfig.title?.titleText },
        // Legend properties
        { selector: { objectName: "legend", propertyName: "visible" }, value: propertiesConfig.legend?.visible },
        { selector: { objectName: "legend", propertyName: "position" }, value: propertiesConfig.legend?.position },
        // Data Labels properties
        { selector: { objectName: "dataLabels", propertyName: "visible" }, value: propertiesConfig.dataLabels?.visible },
        // Category Axis properties
        { selector: { objectName: "categoryAxis", propertyName: "visible" }, value: propertiesConfig.categoryAxis?.visible },
        // Value Axis properties
        { selector: { objectName: "valueAxis", propertyName: "visible" }, value: propertiesConfig.valueAxis?.visible },

        // Add other property selectors as needed based on Power BI capabilities
      ];


      for (const propSetter of propertySetters) {
        // Only attempt to set the property if a value was provided in the config
        if (propSetter.value !== undefined) {
          try {
            // Note: property value format might vary, simple types like boolean, string, number often work directly
            await visual.setProperty(propSetter.selector, {
              schema: "http://powerbi.com/product/schema#property",
              value: propSetter.value
            });
            // console.log(`Set property ${propSetter.selector.objectName}.${propSetter.selector.propertyName} to`, propSetter.value); // Optional: Verbose logging
          } catch (propError) {
            console.warn(`Property not supported or failed to set: ${propSetter.selector.objectName}.${propSetter.selector.propertyName}`, propError);
          }
        }
      }

      console.log("Attempted to set extended properties based on provided config.");
    } catch (error) {
      console.error("Error setting extended properties:", error);
    }
  }, []); // Dependencies: None, relies on the provided visual and config


  const createAuthoringPage = useCallback(async (pageName: string) => {
    try {
      console.log("Creating authoring page, report status:", !!report);
      if (!report) {
        console.error("Report is not initialized");
        return null;
      }

      // Wait for the report to be fully loaded and rendered
      await reportLoadedRef.current?.promise;
      await reportRenderedRef.current?.promise;

      // Get existing pages
      const pages = await report.getPages();
      console.log(`Found ${pages.length} existing pages.`);

      // Check if the page already exists
      const existingPage = pages.find((p: any) => p.name === pageName);

      let page;
      if (existingPage) {
        console.log("Using existing page:", pageName);
        page = existingPage;
      } else {
        console.log("Creating new page:", pageName);
        page = await report.addPage(pageName);
      }

      await page.setActive();
      console.log(`Page "${pageName}" is now active.`);

      setAuthoringPage(page);
      return page;
    } catch (error) {
      console.error("Error creating or setting active authoring page:", error);
      return null;
    }
  }, [report]); // Depend on report

  const createVisualProg = useCallback(async (config: PowerBIConfig) => {
    if (!authoringPage) {
        console.error("Authoring page is undefined. Please create an authoring page first.");
        return;
    }

    // Visual types that typically don't accept data fields in the same way
    const visualTypesWithoutDataRoles = ["shape", "image", "textbox", "slicer"]; // Added textbox
    if (visualTypesWithoutDataRoles.includes(config.visualConfig.visualType)) {
        console.warn(`Skipping data field assignment for visual type "${config.visualConfig.visualType}" as it typically doesn't support standard data roles.`);
        // For these types, we might still create the visual and set properties
        try {
            await authoringPage.setActive();
            console.log("Creating visual (no data roles):", config.visualConfig.visualType);
            const response = await authoringPage.createVisual(config.visualConfig.visualType);
            const visual = response.visual;
            setLastCreatedVisualState(visual);
            window.lastCreatedVisual = visual; // Keep for compatibility with original structure if needed

            // Set dimensions and position
            if (config.visualConfig.dimensions) {
              visual.resizeVisual(
                config.visualConfig.dimensions.width,
                config.visualConfig.dimensions.height
              );
            }
            if (config.visualConfig.position) {
              visual.moveVisual(
                config.visualConfig.position.x,
                config.visualConfig.position.y,
                config.visualConfig.position.z
              );
            }

            // Set extended properties if provided
            if (config.visualProperties) {
              await setExtendedVisualProperties(visual, config.visualProperties);
            }

            console.log("Visual created successfully:", config.visualConfig.visualType);
            return visual; // Return the created visual
        } catch (error) {
          console.error("Error creating visual without data roles:", error);
          return null;
        }
    }

    try {
        await authoringPage.setActive();
        console.log("Attempting to create visual:", config.visualConfig.visualType);

        const response = await authoringPage.createVisual(config.visualConfig.visualType);
        const visual = response.visual;
        setLastCreatedVisualState(visual);
        window.lastCreatedVisual = visual; // Keep for compatibility with original structure if needed

        // Get visual capabilities to find supported data roles
        const capabilities = await visual.getCapabilities();
        const supportedDataRoles = capabilities?.dataRoles || [];
        console.log(`Visual "${config.visualConfig.visualType}" supports roles:`, supportedDataRoles.map((role: any) => role.name));

        const datasets = config.dataSets;

        for (const dataset of datasets) {
             try {
                if (!dataset.table || !dataset.column) {
                    console.warn(`Dataset for role "${dataset.role}" is missing table or column. Skipping this dataset.`);
                    continue;
                }

                // Find the matching role in the visual's capabilities
                // We'll try to match by internal 'name' first, then 'displayName' (case-insensitive)
                const providedRoleNameLower = dataset.role.toLowerCase();

                const matchedRole = supportedDataRoles.find((supportedRole: any) =>
                  // Try matching against the internal name
                  supportedRole.name.toLowerCase() === providedRoleNameLower ||
                  // Try matching against the display name
                  (supportedRole.displayName && supportedRole.displayName.toLowerCase() === providedRoleNameLower)
                );

                if (matchedRole) {
                  // Use the internal name (matchedRole.name) for addDataField
                  await visual.addDataField(matchedRole.name, {
                      table: dataset.table,
                      column: dataset.column
                  });
                  console.log(`Added dataset role "${dataset.role}" mapped to visual role "${matchedRole.name}" with data field:`, { table: dataset.table, column: dataset.column });
                } else {
                  console.warn(`Could not find a supported role for "${dataset.role}" on visual type "${config.visualConfig.visualType}". Skipping this dataset.`);
                }

            } catch (error) {
                console.error(`Error processing dataset role "${dataset.role}":`, error);
            }
        }

        // Set dimensions and position
        if (config.visualConfig.dimensions) {
            visual.resizeVisual(
                config.visualConfig.dimensions.width,
                config.visualConfig.dimensions.height
            );
        } else {
            console.warn("Visual dimensions not provided in config. Using default size.");
        }

        if (config.visualConfig.position) {
            visual.moveVisual(
                config.visualConfig.position.x,
                config.visualConfig.position.y,
                config.visualConfig.position.z
            );
        } else {
            console.warn("Visual position not provided in config. Using default position.");
        }

        // Set extended properties if provided
        if (config.visualProperties) {
           await setExtendedVisualProperties(visual, config.visualProperties);
        }


        console.log(`Visual "${config.visualConfig.visualType}" created, data fields assigned, and properties set.`);
        return visual; // Return the created visual

    } catch (error) {
        console.error("Error during visual creation or data assignment:", error);
        return null;
    }
  }, [authoringPage, setExtendedVisualProperties]); // Dependencies: authoringPage and the property setter

  const embedReport = useCallback(async (embedUrl: string, embedReportId: string, accessToken: string) => {
    if (!containerRef.current) {
      console.error("Container reference is not available. Cannot embed report.");
      return null;
    }

    try {
      // Load the required scripts if they haven't been loaded yet
      await ensurePowerBIScriptsLoaded();

      const powerbiClient = (window as any).powerbi;
      if (!powerbiClient) {
        console.error("PowerBI client is not available after script loading.");
        return null;
      }

      const models = (window as any)["powerbi-client"].models;
      if (!models) {
        console.error("PowerBI models are not available.");
        return null;
      }


      // Create the embed configuration
      const config = {
        type: 'report',
        tokenType: models.TokenType.Embed,
        accessToken: accessToken,
        embedUrl: embedUrl,
        id: embedReportId,
        permissions: models.Permissions.All, // Set permissions for authoring
        viewMode: models.ViewMode.Edit, // Set view mode to Edit for authoring
        settings: {
          panes: {
            filters: { visible: true },
            pageNavigation: { visible: true },
            data: { visible: true }, // Make data pane visible for authoring
            visualizations: { visible: true } // Make visualizations pane visible
          },
          bars: {
            statusBar: { visible: true }
          },
          
        }
      };

      // Embed the report
      console.log("Embedding report with configuration:", config);
      const newReport = powerbiClient.embed(containerRef.current, config);

      // Set up event listeners
      newReport.off("loaded");
      newReport.on("loaded", function() {
        console.log("Report loaded");
        reportLoadedRef.current?.resolve();
        
      });

      newReport.off("error");
      newReport.on("error", function(event: any) {
        console.error("Power BI report error:", event.detail);
      });

      newReport.off("rendered");
      newReport.on("rendered", function() {
        console.log("Report rendered");
        reportRenderedRef.current?.resolve();
        setIsReportReady(true); // Report is ready after rendering
      });

      newReport.off("visualClicked");
      newReport.on("visualClicked", (event: any) => {
          console.log("Visual clicked:", event.detail);
          
      });

      newReport.off("pageChanged");
      newReport.on("pageChanged", (event: any) => {
          console.log("Page changed:", event.detail.newPage.displayName);
          
      });

      // Update the report state
      setReport(newReport);
      console.log("Power BI report embedding initiated.");
      return newReport;
    } catch (error) {
      console.error("Error embedding Power BI report:", error);
      return null;
    }
  }, [containerRef]); // Depend on containerRef

  return {
    report,
    authoringPage,
    lastCreatedVisual: lastCreatedVisualState, // Return state variable instead of window global
    isReportReady,
    embedReport,
    createAuthoringPage,
    createVisualProg,
    setExtendedVisualProperties // Expose property setter if needed externally
  };
};

// Helper function to load PowerBI scripts
async function ensurePowerBIScriptsLoaded() {
  if ((window as any).powerbi && (window as any)["powerbi-client"]) {
    console.log("Power BI scripts already loaded");
    return;
  }

  console.log("Power BI scripts not loaded, starting load process...");
  const loadScript = (src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => {
        console.log(`Script loaded: ${src}`);
        resolve();
      };
      script.onerror = (error) => {
        console.error(`Failed to load script: ${src}`, error);
        // Clean up failed script tag
        script.remove();
        reject(new Error(`Failed to load script: ${src}`));
      };
      // Add crossorigin attribute for better error reporting
      script.setAttribute('crossorigin', 'anonymous');
      document.head.appendChild(script);
    });
  };

  try {
    
    await loadScript('/src/services/powerbi.min.js'); 

    
    try {
      await loadScript('/src/services/powerbi-report-authoring.min.js');
      console.log("Power BI authoring script loaded successfully (if separate).");
    } catch (e) {
      console.warn("Power BI authoring script could not be loaded (may be bundled or not needed):", e);
      
    }

    

    console.log("Power BI scripts loading process completed.");
  } catch (error) {
    console.error('Fatal error loading PowerBI scripts. Embedding will fail.', error);
    throw error; // Re-throw to indicate a critical failure
  }
}