import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Check } from 'lucide-react';
import { toast } from "@/hooks/use-toast";
import TargetAuthenticationFields from './TargetAuthenticationFields';
import SourceAuthenticationFields from './SourceAuthenticationFields';
import CognosPackageSelection from './CognosPackageSelection';
import QlikAppSelection from './QlikAppSelection';
import { Platform } from './PlatformCard';
import BOJPackageSelection from './BOJPackageSelection';
import TableauPackageSelection from './TableauPackageSelection';
import MicroStrategyPackageSelection from './MicroStrategyPackageSelection';

interface ConfigFormProps {
  sourcePlatform: Platform | null;
  targetPlatform: Platform | null;
}

// Interface for storing file information
interface FileData {
  name: string;
  blob: Blob;
  url?: string;
}

// Sample JSON structure for progress updates (used in Input File tab)
const progressData = [
  {
    "message": "Initiated Process",
    "time": "2",
    "progressbar": "1%"
  },
  {
    "message": "Reading file content",
    "time": "5",
    "progressbar": "20%"
  },
  {
    "message": "Analyzing data structure",
    "time": "8",
    "progressbar": "40%"
  },
  {
    "message": "Processing transformations",
    "time": "12",
    "progressbar": "65%"
  },
  {
    "message": "Validating output",
    "time": "16",
    "progressbar": "85%"
  },
  {
    "message": "Conversion completed successfully",
    "time": "20",
    "progressbar": "100%"
  }
];

const ConfigForm: React.FC<ConfigFormProps> = ({ sourcePlatform, targetPlatform }) => {
  const [selectedModes] = useState<string[]>(["Full", "Incremental"]);
  const [showOptionsDropdown, setShowOptionsDropdown] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDownloadFile, setSelectedDownloadFile] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [conversionDetails, setConversionDetails] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const progressIndexRef = useRef(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [downloadableFiles, setDownloadableFiles] = useState<string[]>([]);
  // Set initial value to 'oauth'
  const [sourceAuthMethod, setSourceAuthMethod] = useState<string>('oauth');
  const [targetAuthMethod, setTargetAuthMethod] = useState<string>('oauth');
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  // New state to manage the active tab
  const [activeTab, setActiveTab] = useState<string>('connection');
  const [userManuallySelectedTab, setUserManuallySelectedTab] = useState<boolean>(false);
  // New state to control download tab enablement
  const [isDownloadTabEnabled, setIsDownloadTabEnabled] = useState<boolean>(false);

  // State for platform-specific selections
  const [showCognosPackages, setShowCognosPackages] = useState(false);
  const [showQlikApps, setShowQlikApps] = useState(false);
  const [showBOJPackages, setShowBOJPackages] = useState(false);
  const [showTableauPackages, setShowTableauPackages] = useState(false);
  const [showMicroStrategyPackages, setShowMicroStrategyPackages] = useState(false);

  // State for tracking selected files from platform-specific selections
  const [selectedPlatformFiles, setSelectedPlatformFiles] = useState<string[]>([]);

  // NEW: State for storing actual file data for download
  const [originalFilesData, setOriginalFilesData] = useState<Map<string, FileData>>(new Map());

  // Computed property to check if validate button should be enabled
  const isValidateButtonEnabled = sourceAuthMethod !== 'selectfile' && targetAuthMethod !== 'selectfile';

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      // Clean up blob URLs
      originalFilesData.forEach(fileData => {
        if (fileData.url) {
          URL.revokeObjectURL(fileData.url);
        }
      });
    };
  }, [originalFilesData]);

  // Reset platform-specific selections and validation state when source platform changes
  useEffect(() => {
    // Reset all platform-specific UI states
    setShowCognosPackages(false);
    setShowBOJPackages(false);
    setShowQlikApps(false);
    setShowTableauPackages(false);
    setShowMicroStrategyPackages(false);
    setSelectedPlatformFiles([]);
    setDownloadableFiles([]);
    setSelectedDownloadFile(null);

    // Reset validation state when source changes
    setIsValidated(false);
    setIsValidating(false);

    // **FIXED** Reset conversion and download related states
    setIsDownloadTabEnabled(false);
    setIsConverting(false);
    setUploadProgress(0);
    setConversionDetails('');
    setSelectedFile(null);
    
    // Clear any ongoing conversion process
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    progressIndexRef.current = 0;

    // Clear original files data and blob URLs
    originalFilesData.forEach(fileData => {
      if (fileData.url) {
        URL.revokeObjectURL(fileData.url);
      }
    });
    setOriginalFilesData(new Map());

    // Reset tab to connection when source changes
    setActiveTab('connection');
    setUserManuallySelectedTab(false);

    // Reset authentication methods to 'oauth' when platform changes
    setSourceAuthMethod('oauth');
    setTargetAuthMethod('oauth');

    console.log(`Source platform changed to: ${sourcePlatform}. All states reset.`);
  }, [sourcePlatform]);

  // Update downloadable files when platform files are selected
  useEffect(() => {
    if (selectedPlatformFiles.length > 0) {
      setDownloadableFiles(selectedPlatformFiles);
      // Set the first file as default selection if only one file is selected
      if (selectedPlatformFiles.length === 1) {
        setSelectedDownloadFile(selectedPlatformFiles[0]);
      }
    }
  }, [selectedPlatformFiles]);

  if (!sourcePlatform || !targetPlatform) {
    return (
      <div className="p-6 text-center text-gray-500 italic">
        Please select both source and target platforms to configure migration
      </div>
    );
  }

  // NEW: Function to fetch original files from public directory
  const fetchOriginalFiles = async (fileNames: string[]): Promise<void> => {
    const newOriginalFiles = new Map<string, FileData>();
    
    for (const fileName of fileNames) {
      try {
        console.log(`Fetching file: ${fileName}`);
        // Try multiple possible paths for the files
        const possiblePaths = [
          `/file/${fileName}`,
          `/${fileName}`,
          `/public/file/${fileName}`,
          `/public/${fileName}`
        ];
        
        let response = null;
        let successfulPath = '';
        
        for (const path of possiblePaths) {
          try {
            response = await fetch(path);
            if (response.ok) {
              successfulPath = path;
              break;
            }
          } catch (error) {
            // Continue to next path
            continue;
          }
        }
        
        if (!response || !response.ok) {
          throw new Error(`Failed to fetch ${fileName} from any path`);
        }
        
        const blob = await response.blob();
        
        newOriginalFiles.set(fileName, {
          name: fileName,
          blob: blob,
          url: URL.createObjectURL(blob)
        });
        
        console.log(`Successfully fetched file: ${fileName} from ${successfulPath}, size: ${blob.size} bytes`);
      } catch (error) {
        console.error(`Failed to fetch original file ${fileName}:`, error);
        
        // Create a fallback blob with the filename as content
        const fallbackContent = `File: ${fileName}\nThis is a sample converted file for demonstration purposes.`;
        const fallbackBlob = new Blob([fallbackContent], { type: 'text/plain' });
        
        newOriginalFiles.set(fileName, {
          name: fileName,
          blob: fallbackBlob,
          url: URL.createObjectURL(fallbackBlob)
        });
        
        console.log(`Created fallback file for: ${fileName}`);
      }
    }
    
    setOriginalFilesData(newOriginalFiles);
    console.log(`Total files processed: ${newOriginalFiles.size}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if validate button should be enabled
    if (!isValidateButtonEnabled) {
      toast({
        title: "Authentication Required",
        description: "Please select authentication methods for both source and target platforms.",
        variant: "destructive",
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
      return;
    }

    setIsValidated(false);
    setIsValidating(true);
    // Handle source platform-specific validation
    setTimeout(() => {
      setIsValidating(false);
      setIsValidated(true);
      
      // Handle source platform-specific validation
      if (sourcePlatform === 'cognos') {
        setTimeout(() => {
          setShowCognosPackages(true);
            toast({
            title: "Cognos selected",
            description: "Please select the Cognos packages to migrate.",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
            });
        }, 500); // Show toast after validation animation completes
        return;
      }
      
      if (sourcePlatform === 'businessobjects') {
        setTimeout(() => {
          setShowBOJPackages(true);
          toast({
            title: "Business Object selected",
            description: "Please select the BOJ packages to migrate.",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }, 500); // Show toast after validation animation completes
        return;
      }

      if (sourcePlatform === 'qlik') {
        setTimeout(() => {
          setShowQlikApps(true);
          toast({
            title: "Qlik selected",
            description: "Please select the Qlik apps to migrate.",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }, 500); // Show toast after validation animation completes
        return;
      }

      if (sourcePlatform === 'tableau') {
        setTimeout(() => {
          setShowTableauPackages(true);
          toast({
            title: "Tableau selected",
            description: "Please select the Tableau packages to migrate.",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }, 500); // Show toast after validation animation completes
        return;
      }
      
      if (sourcePlatform === 'microstrategy') {
        setTimeout(() => {
          setShowMicroStrategyPackages(true);
          toast({
            title: "MicroStrategy selected",
            description: "Please select the MicroStrategy packages to migrate.",
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }, 500); // Show toast after validation animation completes
        return;
      }

      // For other sources, download sample file after validation
      setTimeout(() => {
        toast({
          title: "Validation successful",
          description: "Connections validated successfully. Sample file downloaded.",
          style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
        });
      }, 500); // Show toast after validation animation completes
      
    }, 3000); // 3 seconds validation animation

    console.log('Migration configuration submitted', { sourcePlatform, targetPlatform, sourceAuthMethod, targetAuthMethod });
  };

  // Handle toggling the options dropdown visibility
  const handleOptionsDropdownToggle = () => {
    if (!hasInteracted) setHasInteracted(true);
    setShowOptionsDropdown(!showOptionsDropdown);
  };

  const handleSourceAuthMethodChange = (value: string) => {
    setSourceAuthMethod(value);
    // Reset validation status when auth method changes
    setIsValidated(false);
    setIsValidating(false);
  };

  const handleTargetAuthMethodChange = (value: string) => {
    setTargetAuthMethod(value);
    // Reset validation status when auth method changes
    setIsValidated(false);
    setIsValidating(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      // Reset progress when new file is selected
      setUploadProgress(0);
      setConversionDetails('');
      setIsConverting(false);
      progressIndexRef.current = 0;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      toast({
        title: "File selected",
        description: `${e.target.files[0].name} ready for conversion`,
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
      // Disable download tab when a new file is selected
      setIsDownloadTabEnabled(false);
    }
  };

  // Modified handleConvertFile to fetch original files
  const handleConvertFile = () => {
    setIsConverting(true);
    setIsDownloadTabEnabled(false);
    setUploadProgress(0);
    setConversionDetails('');
    progressIndexRef.current = 0;
    setUserManuallySelectedTab(false);

    const processProgress = () => {
      if (progressIndexRef.current < progressData.length) {
        const data = progressData[progressIndexRef.current];
        const timeInSeconds = parseInt(data.time, 10);
        const progressBarValue = parseInt(data.progressbar, 10);
        const message = data.message;
        const timestamp = new Date().toLocaleTimeString();

        timeoutRef.current = setTimeout(() => {
          setUploadProgress(progressBarValue);
          setConversionDetails(prev =>
            `${prev}${prev ? '\n' : ''}<span style="color: purple;">[${timestamp}]</span> <span style="color: blue;">INFO</span> <span style="color: cement;">${message}</span>`
          );
          progressIndexRef.current++;
          processProgress();
        }, timeInSeconds * 1000);
      } else {
        setIsConverting(false);
        setIsDownloadTabEnabled(true);
        
        // Fetch original files when conversion is complete
        if (selectedPlatformFiles.length > 0) {
          fetchOriginalFiles(selectedPlatformFiles);
        }
        
        toast({
          title: "Conversion Complete",
          description: "File has been successfully converted. Original files are now available for download.",
          style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
        });
        setActiveTab('download');
      }
    };
    processProgress();
  };

  // For Source Authentication options
  const renderSourceAuthOptions = () => {
    return (
      <SelectContent>
        <SelectItem value="selectfile">Select</SelectItem>
        <SelectItem value="oauth">OAuth</SelectItem>
        <SelectItem value="apikey">API Key</SelectItem>
        <SelectItem value="basic">Username/Password</SelectItem>
      </SelectContent>
    );
  };

  // For Target Authentication options
  const renderTargetAuthOptions = () => {
    return (
      <SelectContent>
        <SelectItem value="selectfile">Select</SelectItem>
        <SelectItem value="oauth">OAuth</SelectItem>
        <SelectItem value="apikey">API Key</SelectItem>
        {targetPlatform !== 'powerbi' && 
          <SelectItem value="basic">Username/Password</SelectItem>}
      </SelectContent>
    );
  };

  const renderValidationStatus = () => {
    if (isValidating) {
      return (
        <div className="animate-pulse flex items-center justify-center h-5 w-5 rounded-full bg-blue-100">
          <div className="h-3 w-3 rounded-full bg-blue-500"></div>
        </div>
      );
    }
    
    if (isValidated) {
      return (
        <div className="flex items-center justify-center h-6 w-6 rounded-full bg-green-100">
          <Check className="h-4 w-4 text-green-500" />
        </div>
      );
    }
    
    return null;
  };

  // Handler for the "Next" button in the Options tab
  const handleNextTab = () => {
    setActiveTab('mapping');
  };

  // Handler for when platform package selection is complete
  const handleCognosSelectionComplete = (selectedFiles: string[]) => {
    setSelectedPlatformFiles(selectedFiles);
    setActiveTab('options');
  };

  const handleMicrostrategySelectionComplete = (selectedFiles: string[]) => {
    setSelectedPlatformFiles(selectedFiles);
    setActiveTab('options');
  };

  const handleQlikSelectionComplete = (selectedFiles: string[]) => { 
    setSelectedPlatformFiles(selectedFiles);
    setActiveTab('options');
  };

  const handleTableauSelectionComplete = (selectedFiles: string[]) => {
    setSelectedPlatformFiles(selectedFiles);
    setActiveTab('options');
  };

  const handleBOJSelectionComplete = (selectedFiles: string[]) => {
    setSelectedPlatformFiles(selectedFiles);
    setActiveTab('options');
  };

  // FIXED: Modified handleDownloadFile to properly download the exact selected file
  const handleDownloadFile = () => {
    if (!selectedDownloadFile) {
      toast({
        title: "No file selected",
        description: "Please select a file to download.",
        variant: "destructive",
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
      return;
    }

    console.log(`Attempting to download file: ${selectedDownloadFile}`);
    console.log(`Available files in originalFilesData:`, Array.from(originalFilesData.keys()));

    // Check if we have the original file data
    const originalFileData = originalFilesData.get(selectedDownloadFile);
    
    if (originalFileData) {
      console.log(`Found file data for: ${selectedDownloadFile}, size: ${originalFileData.blob.size} bytes`);
      
      // Create download link with the original file data
      const link = document.createElement('a');
      link.href = originalFileData.url || URL.createObjectURL(originalFileData.blob);
      link.download = selectedDownloadFile;
      link.style.display = 'none';
      
      // Add to DOM, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Download Started",
        description: `File "${selectedDownloadFile}" (${(originalFileData.blob.size / 1024).toFixed(2)} KB) download has been initiated.`,
        style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
      });
    } else {
      console.log(`File data not found for: ${selectedDownloadFile}, attempting direct download`);
      
      // Fallback: Try to fetch and download the file directly
      const attemptDirectDownload = async () => {
        try {
          const possiblePaths = [
            `/file/${selectedDownloadFile}`,
            `/${selectedDownloadFile}`,
            `/public/file/${selectedDownloadFile}`,
            `/public/${selectedDownloadFile}`
          ];
          
          let response = null;
          for (const path of possiblePaths) {
            try {
              response = await fetch(path);
              if (response.ok) {
                break;
              }
            } catch (error) {
              continue;
            }
          }
          
          if (response && response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = url;
            link.download = selectedDownloadFile;
            link.style.display = 'none';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Clean up
            URL.revokeObjectURL(url);
            
            toast({
              title: "Download Started",
              description: `File "${selectedDownloadFile}" (${(blob.size / 1024).toFixed(2)} KB) download has been initiated.`,
              style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
            });
          } else {
            throw new Error('File not found');
          }
        } catch (error) {
          console.error(`Failed to download file: ${selectedDownloadFile}`, error);
          
          // Last resort: Create a sample file
          const sampleContent = `Sample converted file: ${selectedDownloadFile}\n\nThis is a demonstration file showing the converted content from ${sourcePlatform} to ${targetPlatform}.\n\nGenerated on: ${new Date().toISOString()}`;
          const sampleBlob = new Blob([sampleContent], { type: 'text/plain' });
          const sampleUrl = URL.createObjectURL(sampleBlob);
          
          const link = document.createElement('a');
          link.href = sampleUrl;
          link.download = selectedDownloadFile.replace(/\.[^/.]+$/, '.txt'); // Change extension to .txt for sample
          link.style.display = 'none';
          
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          URL.revokeObjectURL(sampleUrl);
          
          toast({
            title: "Sample Download Started",
            description: `Sample file for "${selectedDownloadFile}" has been generated and downloaded.`,
            style: { minHeight: "80px", position: "fixed", left: 0, bottom: 10, width: "25%" }
          });
        }
      };
      
      attemptDirectDownload();
    }
  };

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <h3 className="text-xl font-semibold mb-4">Configure Migration</h3>
      <Tabs value={activeTab} onValueChange={(value) => {
        setActiveTab(value);
        setUserManuallySelectedTab(true);
      }}>
        <TabsList className="mb-4">
          <TabsTrigger value="connection">Connection</TabsTrigger>
          <TabsTrigger value="options">Options</TabsTrigger>
          <TabsTrigger value="mapping">Convert</TabsTrigger>
          <TabsTrigger value="download" disabled={!isDownloadTabEnabled}>Download</TabsTrigger>
        </TabsList>
        <TabsContent value="connection">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Source Connection */}
            <div className="space-y-2">
              <h4 className="font-medium">Source Connection ({sourcePlatform.charAt(0).toUpperCase() + sourcePlatform.slice(1)})</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Server URL</label>
                  <Input disabled placeholder="http://computer_name/ibmcognos/bi/v1/disp?b_action=icd." style={{ filter: "blur(4px)" }}/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Authentication</label>
                  <Select onValueChange={handleSourceAuthMethodChange} value={sourceAuthMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    {renderSourceAuthOptions()}
                  </Select>
                </div>
              </div>
              
              {/* Source Authentication fields */}
              <div className="mt-4">
                <SourceAuthenticationFields
                  platform={sourcePlatform}
                  targetPlatform={targetPlatform}
                  authenticationType={sourceAuthMethod}
                />
              </div>
            </div>

            {/* Target Connection */}
            <div className="space-y-2">
              <h4 className="font-medium">Target Connection ({targetPlatform.charAt(0).toUpperCase() + targetPlatform.slice(1)})</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Server URL</label>
                  <Input disabled placeholder="online.tableau.com/#/site" style={{ filter: "blur(4px)" }}/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Authentication</label>
                  <Select onValueChange={handleTargetAuthMethodChange} value={targetAuthMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    {renderTargetAuthOptions()}
                  </Select>
                </div>
              </div>
              
              {/* Target Authentication fields */}
              <div className="mt-4">
                <TargetAuthenticationFields
                  authenticationType={targetAuthMethod}
                  platform={targetPlatform}
                />
              </div>
            </div>

            {/* Validate Connections Button */}
            <Button
              className={`w-full mt-4 ${isValidateButtonEnabled 
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-gray-400 cursor-not-allowed'
              }`}
              type="submit"
              disabled={isValidating || !isValidateButtonEnabled}
            >
              {renderValidationStatus()}
              <span>{isValidating ? 'Validating...' : (isValidated ? 'Validated' : 'Validate Connections')}</span>
            </Button>
            
            {/* Helper text when button is disabled */}
            {!isValidateButtonEnabled && (
              <p className="text-sm text-gray-500 text-center mt-2">
                Please select authentication methods for both source and target platforms to enable validation.
              </p>
            )}
          </form>

          {/* Cognos Package Selection Section */}
          {showCognosPackages && (
            <CognosPackageSelection 
              onNext={(selectedFiles) => handleCognosSelectionComplete(selectedFiles)} 
            />
          )}

          {/* Qlik Apps Selection Section */}
          {showQlikApps && (
            <QlikAppSelection 
              onNext={(selectedFiles) => handleQlikSelectionComplete(selectedFiles)} 
            />
          )}

          {/* BOJ Package Selection Section */}
          {showBOJPackages && (
            <BOJPackageSelection 
              onNext={(selectedFiles) => handleBOJSelectionComplete(selectedFiles)} 
            />
          )}

          {/* Tableau Package Selection Section */}
          {showTableauPackages && (
            <TableauPackageSelection 
              onNext={(selectedFiles) => handleTableauSelectionComplete(selectedFiles)} 
            />
          )}
            
          {/* MicroStrategy Package Selection Section */}
          {showMicroStrategyPackages && (
            <MicroStrategyPackageSelection 
              onNext={(selectedFiles) => handleMicrostrategySelectionComplete(selectedFiles)} 
            />
          )}

        </TabsContent>

        <TabsContent value="options">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Custom Multi-select Dropdown for Migration Mode */}
              <div className="space-y-2 relative">
                <label className="text-sm font-medium">Migration Mode</label>
                <button
                  type="button"
                  onClick={handleOptionsDropdownToggle}
                  className="flex items-center justify-between w-full border rounded-md px-3 py-2 bg-white text-left shadow-sm"
                >
                  <span>
                    {selectedModes.length > 0
                      ? selectedModes.join(", ")
                      : "Select mode"}
                  </span>
                  <svg
                    className={`w-4 h-4 ml-2 transition-transform duration-200 ${showOptionsDropdown ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showOptionsDropdown && (
                  <div
                    className="absolute mt-1 w-full border rounded-md bg-white shadow-lg z-10"
                    tabIndex={-1}
                    onBlur={() => setShowOptionsDropdown(false)}
                    ref={el => {
                      if (el) {
                        const handleClickOutside = (event: MouseEvent) => {
                          if (!el.contains(event.target as Node)) {
                            setShowOptionsDropdown(false);
                          }
                        };
                        document.addEventListener("mousedown", handleClickOutside);
                        return () => {
                          document.removeEventListener("mousedown", handleClickOutside);
                        };
                      }
                    }}
                  >
                    <label className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer">
                      <Checkbox
                        checked={selectedModes.includes("Full")}
                        className="mr-2"
                      />
                      Full Migration
                    </label>
                    <label className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer">
                      <Checkbox
                        checked={selectedModes.includes("Incremental")}
                        className="mr-2"
                      />
                      Incremental Update
                    </label>
                    <label className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer">
                      <Checkbox
                        checked={selectedModes.includes("test")}
                        className="mr-2"
                      />
                      Test Migration
                    </label>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Error Handling</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select handling" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stop">Stop on Error</SelectItem>
                    <SelectItem value="continue">Continue with Warnings</SelectItem>
                    <SelectItem value="ignore">Ignore Errors</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
              onClick={handleNextTab}
            >
              Next
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="mapping">
          <div className="space-y-4">
            <div className="border border-dashed border-gray-300 rounded-md p-6 bg-gray-50 text-center">
              <div className="mb-4 flex justify-center">
                <Check className="h-10 w-10 text-green-500" />
              </div>
              <p className="text-sm text-gray-500 mb-3">
                {selectedFile ? `Selected: ${selectedFile.name}` : 'Ready to convert your migration file to the target platform format.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={handleConvertFile}
                  className="flex items-center justify-center bg-blue-600 hover:bg-blue-700"
                >
                  {isConverting ? 'Converting...' : 'Convert'}
                </Button>
              </div>
            </div>
            {/* Section for progress bar */}
            <div className="border border-gray-200 rounded-md p-6 bg-gray-50">
              <label className="text-sm font-medium block mb-2">Progress</label>
              <div className="relative bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="absolute top-0 left-0 bg-blue-500 rounded-full h-full transition-all duration-1000 ease-in-out"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex justify-between">
                <span>Status: {isConverting ? 'Converting...' : (uploadProgress === 100 ? 'Completed' : 'Ready')}</span>
                <span>{uploadProgress}% Complete</span>
              </p>
            </div>
            {/* Text area for conversion details */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Conversion Details</label>
              <div
                className="w-full border rounded-md p-3 text-sm font-mono overflow-y-auto h-48"
                style={{ backgroundColor: '#f5f5f5' }}
              >
                {conversionDetails.split('\n').map((line, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: line }} className="mb-1" />
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="download">
          <div className="space-y-4 border border-dashed border-gray-300 rounded-md p-6 bg-gray-50">
            <div>
              <label className="text-sm font-medium block mb-2">Select File to Download</label>
              <Select value={selectedDownloadFile || ""} onValueChange={setSelectedDownloadFile}>
                <SelectTrigger>
                  <SelectValue placeholder="Select File" />
                </SelectTrigger>
                <SelectContent>
                  {downloadableFiles.length > 0 ? (
                    downloadableFiles.map((file) => (
                      <SelectItem key={file} value={file}>
                        {file} {originalFilesData.has(file)}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="no-files" disabled>No files available</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
            {selectedDownloadFile && originalFilesData.has(selectedDownloadFile) && (
              <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                ✓ File ready for download: {selectedDownloadFile} ({(originalFilesData.get(selectedDownloadFile)!.blob.size / 1024).toFixed(2)} KB)
              </div>
            )}
            {selectedDownloadFile && !originalFilesData.has(selectedDownloadFile) && (
              <div className="text-sm text-yellow-600 bg-yellow-50 p-2 rounded">
                ⚠ File will be downloaded or generated: {selectedDownloadFile}
              </div>
            )}
            <Button
              onClick={handleDownloadFile}
              disabled={!selectedDownloadFile || downloadableFiles.length === 0}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Download
            </Button>
           
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConfigForm;
