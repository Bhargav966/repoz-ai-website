
/**
 * Utility functions for handling Power BI configurations
 */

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
  role: string;
  table?: string;
  column?: string;
  schema?: string;
  [key: string]: any;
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
}

export interface PowerBIConfig {
  visualConfig: VisualConfig;
  dataSets: DataSet[];
  visualProperties?: VisualProperties;
}

/**
 * Parses a JSON string into a PowerBI configuration object
 * @param jsonString The JSON string to parse
 * @returns The parsed configuration object
 */
export const parseConfigJson = (jsonString: string): PowerBIConfig[] => {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Failed to parse Power BI configuration:", error);
    return [];
  }
};

/**
 * Validates a PowerBI configuration object
 * @param config The configuration to validate
 * @returns True if the configuration is valid, false otherwise
 */
export const isValidConfig = (config: PowerBIConfig): boolean => {
  if (!config.visualConfig || !config.dataSets) {
    return false;
  }
  
  // Check if the visual type is specified
  if (!config.visualConfig.visualType) {
    return false;
  }
  
  // Check if dimensions and position are defined
  if (!config.visualConfig.dimensions || !config.visualConfig.position) {
    return false;
  }
  
  // Check if at least one dataset is defined
  if (config.dataSets.length === 0) {
    return false;
  }
  
  return true;
};
