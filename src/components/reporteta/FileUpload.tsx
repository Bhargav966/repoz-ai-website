import { useState } from "react";
import { Upload, File, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RadioGroup,
  RadioGroupItem,
  RadioGroupIndicator,
} from "@radix-ui/react-radio-group";
import { Label } from "@radix-ui/react-label";

interface FileUploadProps {
  label: string;
  accept?: string;
  onChange?: (files: File[]) => void;
}

const FileUpload = ({ label, accept = ".twb", onChange }: FileUploadProps) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedDataSource, setSelectedDataSource] = useState("Tableau");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => file.name.toLowerCase().endsWith(".twb"));
    
    if (validFiles.length !== files.length) {
      alert("Only .twb files are supported.");
    }

    const newFiles = [...selectedFiles, ...validFiles].slice(0, 10);
    setSelectedFiles(newFiles);
    if (onChange) onChange(newFiles);
    e.target.value = "";
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const validFiles = files.filter(file => file.name.toLowerCase().endsWith(".twb"));
    
    if (validFiles.length !== files.length) {
      alert("Only .twb files are supported.");
    }

    const newFiles = [...selectedFiles, ...validFiles].slice(0, 10);
    setSelectedFiles(newFiles);
    if (onChange) onChange(newFiles);
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    if (onChange) onChange(newFiles);
  };

  return (
    <div className="w-full">

       <div className="flex justify-end mb-4">
        <RadioGroup
          defaultValue="Tableau"
          onValueChange={setSelectedDataSource}
          className="grid grid-cols-5 gap-4 text-xs"
        >
          
          <div className="flex items-center space-x-2">
            <RadioGroupItem
              value="Tableau"
              id="tableau"
              className="relative w-4 h-4 rounded-full border border-gray-500 flex items-center justify-center focus:outline-none"
            >
              <RadioGroupIndicator className="w-2 h-2 rounded-full bg-blue-600" />
            </RadioGroupItem>
            <Label htmlFor="tableau" className="cursor-pointer">
              Tableau
            </Label>
          </div>
          
            <div className="flex items-center space-x-2" title="Please Contact for a Demo">
            <RadioGroupItem
              value="Cognos"
              id="cognos"
              disabled
              className="relative w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center opacity-50 cursor-not-allowed"
            >
              <RadioGroupIndicator className="w-2 h-2 rounded-full bg-blue-600" />
            </RadioGroupItem>
            <Label
              htmlFor="cognos"
              className="cursor-not-allowed opacity-50"
            >
              Cognos
            </Label>
            </div>
          
          <div className="flex items-center space-x-2" title="Please Contact for a Demo">
            <RadioGroupItem
              value="MSTR"
              id="mstr"
              disabled
              className="relative w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center opacity-50 cursor-not-allowed"
            >
              <RadioGroupIndicator className="w-2 h-2 rounded-full bg-blue-600" />
            </RadioGroupItem>
            <Label htmlFor="mstr" className="cursor-not-allowed opacity-50">
              MSTR
            </Label>
          </div>
          
          <div className="flex items-center space-x-2" title="Please Contact for a Demo">
            <RadioGroupItem
              value="BOBJ"
              id="bobj"
              disabled
              className="relative w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center opacity-50 cursor-not-allowed"
            >
              <RadioGroupIndicator className="w-2 h-2 rounded-full bg-blue-600" />
            </RadioGroupItem>
            <Label htmlFor="bobj" className="cursor-not-allowed opacity-50">
              BOBJ
            </Label>
          </div>
        
          <div className="flex items-center space-x-2" title="Please Contact for a Demo">
            <RadioGroupItem
              value="Qlik"
              id="qlik"
              disabled
              className="relative w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center opacity-50 cursor-not-allowed"
            >
              <RadioGroupIndicator className="w-2 h-2 rounded-full bg-blue-600" />
            </RadioGroupItem>
            <Label htmlFor="qlik" className="cursor-not-allowed opacity-50">
              Qlik
            </Label>
          </div>
        </RadioGroup>
      </div>

      <input
        type="file"
        id="file-upload"
        className="hidden"
        accept={accept}
        onChange={handleFileChange}
        multiple
      />
      <div
        className={`border-2 border-dashed rounded-xl p-8 transition-all duration-200 text-center cursor-pointer
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <div className="flex flex-col items-center justify-center gap-3">
          {selectedFiles.length > 0 ? (
            <div className="w-full space-y-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <File className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">{file.name}</span>
                    <span className="text-xs text-gray-500">({Math.round(file.size / 1024)} KB)</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(index);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              {selectedFiles.length < 10 && (
                <div className="text-sm text-gray-500 mt-2">
                  Drop more files or click to add more (max 10)
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center animate-float">
                <Upload className="w-6 h-6 text-gray-500" />
              </div>
              <div className="text-sm font-medium text-gray-900">{label}</div>
              <div className="text-xs text-gray-500">Drag & drop or click to browse (max 10 files)</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;