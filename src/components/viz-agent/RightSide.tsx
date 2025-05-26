
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { ExternalLink } from 'lucide-react';
import ImageCarousel from './ImageCarousel';
import { Textarea } from "@/components/ui/textarea";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faQuoteRight } from "@fortawesome/free-solid-svg-icons";
import { templateMappings } from '@/utils/templateMappings';
import Navbar from './Navbar';

const RightSide: React.FC = () => {
  // Navigation hook for routing
  const navigate = useNavigate();
  
  // Ref for the input element
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Component state
  const [file, setFile] = useState<File | null>(null);
  const [apiUrl, setApiUrl] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showUpload, setShowUpload] = useState<boolean>(true);
  const [completionVisible, setCompletionVisible] = useState<boolean>(false);
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [completedStages, setCompletedStages] = useState<boolean[]>([false, false, false]);
  const [reportUrl, setReportUrl] = useState<string>('');
  const [selectedImagePath, setSelectedImagePath] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showPromptSection, setShowPromptSection] = useState<boolean>(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const loaderMessages = [
    'Analyzing the data...',
    'Processing the data...',
    'Generating visualizations...'
  ];

  // Reset all UI state
  const resetState = () => {
    setFile(null);
    setApiUrl('');
    setDescription('');
    setIsGenerating(false);
    setShowUpload(true);
    setCompletionVisible(false);
    setActiveStage(null);
    setCompletedStages([false, false, false]);
    setShowPromptSection(false);
    setSelectedImagePath(null);
    setSelectedTemplate(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Determine endpoint based on file extension
  const handleFileSelect = (selected: File | null) => {
    if (!selected) {
      toast.error('No file selected');
      return;
    }
    setFile(selected);
    const ext = selected.name.split('.').pop()?.toLowerCase() || '';
    if (ext === 'csv') {
      setApiUrl('https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/powerbi/csv-to-report');
    } else if (ext === 'xls' || ext === 'xlsx') {
      setApiUrl('https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/powerbi/excel-to-report');
    } else {
      toast.error('Unsupported file type. Please upload a CSV or Excel file.');
      resetState();
      return;
    }
  };

  // Handle image selection from carousel - now takes imagePath and templateName
  const handleImageSelect = (imagePath: string, templateName: string) => {
    setSelectedImageIndex(null);
    setSelectedTemplate(templateName);
    console.log(`Selected template: ${templateName} for image path: ${imagePath}`);
    setShowPromptSection(true);
  };

  // Drag-and-drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // Loader stage helpers
  const resetLoaderStages = () => {
    setActiveStage(null);
    setCompletedStages([false, false, false]);
  };

  const runStage = (stageIndex: number, delay: number): Promise<void> =>
    new Promise((resolve) => {
      setActiveStage(stageIndex);
      setTimeout(() => {
        completeStage(stageIndex);
        resolve();
      }, delay);
    });

  const completeStage = (stageIndex: number) => {
    setCompletedStages((prev) => {
      const updated = [...prev];
      updated[stageIndex] = true;
      return updated;
    });
    if (stageIndex !== 2) {
      setActiveStage(null);
    }
  };

  // Main integration of the curl POST
  const handleGenerate = async () => {
    if (!file || !description.trim()) {
      toast.error('Please upload a file and provide a description.');
      return;
    }
    
    setShowUpload(false);
    setIsGenerating(true);
    resetLoaderStages();

    // Sequential loader animation
    await runStage(0, 2000);
    await runStage(1, 2000);
    setActiveStage(2);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('prompt', description.trim());
      formData.append('group_id', 'string'); // replace with actual group_id if needed
      
      // Add template to the payload if one is selected
      if (selectedTemplate) {
        formData.append('template', selectedTemplate);
        console.log(`Sending template: ${selectedTemplate} in the API payload`);
      }

      const response = await fetch(apiUrl, {
        method: 'POST',
        mode: 'cors',
        headers: { Accept: 'application/json, text/html' },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server returned ${response.status}: ${response.statusText}\n${errorText}`);
      }

      const contentType = response.headers.get('content-type') || '';
      let embedUrl: string;
      if (contentType.includes('application/json')) {
        const json = await response.json();
        embedUrl = `/power-bi-report?embed_url=${encodeURIComponent(json.embed_url)}&report_id=${json.report_id}&access_token=${json.access_token}&config=${encodeURIComponent(JSON.stringify(json.config))}`;
      } else {
        const html = await response.text();
        const blob = new Blob([html], { type: 'text/html' });
        embedUrl = URL.createObjectURL(blob);
      }

      setReportUrl(embedUrl);
      setCompletionVisible(true);
      completeStage(2); // Mark the final stage as completed
    } catch (err: any) {
      toast.error('Error generating dashboard: ' + err.message);
      resetState();
    }
  };

  const isGenerateEnabled = () => file !== null && description.trim() !== '';

  return (
    <section className="right-side max-h-[825px] overflow-y-auto p-4">
      
      {!isGenerating && (
        <div className="upload-container">
          <Navbar />
          <div className="radio-group mb-3 flex space-x-4 justify-center">
            
            <label className="radio-label flex items-center cursor-pointer">
              <input type="radio" name="dashboardType" value="PowerBI" defaultChecked className="mr-1" />
              <img
                width="20"
                height="20"
                className="mx-1"
                src="https://img.icons8.com/fluency/48/power-bi-2021.png"
                alt="Power BI"
              />
              <span className="text-black text-sm">Power BI</span>
            </label>
            <label className="radio-label flex items-center cursor-not-allowed">
              <input type="radio" name="dashboardType" value="Tableau" disabled className="mr-1" />
              <img
                width="20"
                height="20"
                className="mx-1"
                src="https://img.icons8.com/color/48/tableau-software.png"
                alt="Tableau"
              />
              <span className="text-black opacity-50 text-sm">Tableau</span>
            </label>
            <label className="radio-label flex items-center cursor-not-allowed">
              <input type="radio" name="dashboardType" value="Looker" disabled className="mr-1" />
              <img
                width="20"
                height="20"
                className="mx-1"
                src="https://img.icons8.com/color/48/google-looker.png"
                alt="Looker"
              />
              <span className="text-black opacity-50 text-sm">Looker</span>
            </label>
          </div>
         

          <div
            className="upload-box border-2 border-dashed border-gray-300 rounded-lg p-3 text-center cursor-pointer hover:bg-gray-50 transition-colors mb-2"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept=".csv,.xls,.xlsx"
              style={{ display: 'none' }}
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            />
            <p className="upload-text text-base font-medium">Drag & Drop Files Here</p>
            <p className="upload-subtext text-xs text-gray-500">Supports CSV, XLS, and XLSX files</p>
          </div>
          
          {file && (
            <p className="selected-file text-center text-xs font-medium bg-blue-100 p-1 rounded mb-2">
              Selected file: {file.name}
            </p>
          )}
          
          <a
            className="data-set block text-center mt-4 mb-8 mr-[25%] text-blue-600 hover:underline text-xs"
            target="_blank"
            style={{ textDecoration: 'underline' }}
            rel="noopener noreferrer"
            href="https://repoz-my.sharepoint.com/:f:/g/personal/saransrirama_mail_repoz_ai/EhCz4NN8brVJkp2K1vAhnyABNMSlyMcuETW-03yvefgS0Q?e=3RNAKw"
          >
            Sample Datasets for Agent
          </a>

          {/* Carousel only visible when not showing prompt section */}
          {!showPromptSection && (
            <div className="carousel-section mt-2">
              <p className="text-center mb-1 font-medium text-sm">
                {!file ? "Please upload a file to select a visualization template" : "Please select a visualization template:"}
              </p>
              <ImageCarousel 
                onSelectImage={handleImageSelect} 
                isSelectable={!!file} 
                uploadedImages={uploadedImages}
              />
            </div>
          )}

          {/* Show prompt section after image selection */}
          {showPromptSection && (
            <div className="description-container mt-3 bg-gray-50 p-2 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-medium">How would you like your dashboard to look?</h3>
                <button 
                  onClick={() => setShowPromptSection(false)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Choose Different Template
                </button>
              </div>
              {selectedTemplate && (
                <p className="text-xs text-green-600 mb-2">
                  Selected template: {selectedTemplate}
                </p>
              )}
              <div className="textarea-wrapper mb-2">
                <Textarea
                  className="w-full border border-gray-300 rounded text-black min-h-[85px] text-sm"
                  placeholder="Describe your ideal dashboard layout and visualizations..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <button
                className={`generate-btn w-full py-1.5 px-3 rounded text-white text-sm font-medium ${
                  isGenerateEnabled() ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'
                } transition-colors`}
                disabled={!isGenerateEnabled()}
                onClick={handleGenerate}
              >
                Generate Dashboard
              </button>
              
              <div className="mt-2 space-y-1 text-gray-700 text-xs"> 
              <dt className="desc-title font-semibold mb-1">Example Prompts:</dt> 
              <ol className="list-inside list-none ml-4 space-y-1"> 
                <li>
                  <FontAwesomeIcon icon={faQuoteLeft} size="xl" className="mr-1 text-gray-500 text-lg" /> 
                  Show me a dashboard that would analyze the data and give me a nice view to start
                  <FontAwesomeIcon icon={faQuoteRight} size="xl" className="ml-1 text-gray-500 text-lg" /> 
                </li>
                <li>
                  <FontAwesomeIcon icon={faQuoteLeft} size="xl" className="mr-1 text-gray-500" />
                  Create a line chart showing monthly revenue trends and highlight any dips
                  <FontAwesomeIcon icon={faQuoteRight} size="xl" className="ml-1 text-gray-500" />.
                </li>
                <li>
                  <FontAwesomeIcon icon={faQuoteLeft} size="xl" className="mr-1 text-gray-500" />
                  Create a report leveraging both charts and table visualization and show me the same in blue and white color pattern
                  <FontAwesomeIcon icon={faQuoteRight} size="xl" className="ml-1 text-gray-500" />.
                </li>
              </ol>
            </div>
            </div>
          )}
        </div>
      )}

      {isGenerating && (
        <div className="loader-container">
          <div className="stages-container">
            {loaderMessages.map((label, index) => {
              const isActive = activeStage === index;
              const isDone = completedStages[index];
              const stageClass = [
                'loader-stage',
                isDone ? 'completed' : '',
                isActive ? 'active blink-animation' : ''
              ].filter(Boolean).join(' ');

              // Return two elements in an array (no Fragment)
              return [
                <div key={`stage-${index}`} className={stageClass}>
                  {index === 0 && (
                    <svg
                      className="icon"
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    >
                      <path d="M12 20V10" />
                      <path d="M18 20V4" />
                      <path d="M6 20v-8" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg
                      className="icon"
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    >
                      <path d="M12 3v19" />
                      <path d="M5 8h14" />
                      <path d="M5 16h14" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg
                      className="icon"
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  )}
                  <div className="stage-info">
                    <p className="stage-label">{label}</p>
                  </div>
                </div>,
                index < loaderMessages.length - 1 ? (
                  <div key={`connector-${index}`} className="connector-line" />
                ) : null
              ];
            })}
          </div>
          {completionVisible && (
            <div className="mt-4 text-center">
              <h2 className="text-lg font-bold">Analysis Complete!</h2>
              <p className="mt-2">Your dashboard is ready for review</p>
              <Button
                className="mt-4"
                onClick={() => {
                  resetState();
                  navigate(reportUrl);
                }}
              >
                <span className="inline-flex items-center gap-2">
                  View Report <ExternalLink className="h-4 w-4" />
                </span>
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default RightSide;




