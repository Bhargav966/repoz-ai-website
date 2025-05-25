import { useState } from "react";
import { Upload, File } from "lucide-react";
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
  onChange?: (file: File | null) => void;
}

const FileUpload = ({ label, accept = ".twb", onChange }: FileUploadProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedDataSource, setSelectedDataSource] = useState("Tableau");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && file.name.toLowerCase().endsWith(".twb")) {
      setSelectedFile(file);
      if (onChange) onChange(file);
    } else if (file) {
      alert("Only .twb files are supported.");
      e.target.value = "";
      setSelectedFile(null);
      if (onChange) onChange(null);
    } else {
      setSelectedFile(null);
      if (onChange) onChange(null);
    }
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

    const file = e.dataTransfer.files?.[0] || null;
    if (file && file.name.toLowerCase().endsWith(".twb")) {
      setSelectedFile(file);
      if (onChange) onChange(file);
    } else if (file) {
      alert("Only .twb files are supported.");
      setSelectedFile(null);
      if (onChange) onChange(null);
    } else {
      setSelectedFile(null);
      if (onChange) onChange(null);
    }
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
          
          <div className="flex items-center space-x-2">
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
          
          <div className="flex items-center space-x-2">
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
          
          <div className="flex items-center space-x-2">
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
        
          <div className="flex items-center space-x-2">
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
      />
      <div
        className={`border-2 border-dashed rounded-xl p-8 transition-all duration-200 text-center cursor-pointer
          ${isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("file-upload")?.click()}
      >
        <div className="flex flex-col items-center justify-center gap-3">
          {selectedFile ? (
            <>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <File className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-sm font-medium text-gray-900">
                {selectedFile.name}
              </div>
              <div className="text-xs text-gray-500">
                {Math.round(selectedFile.size / 1024)} KB
              </div>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center animate-float">
                <Upload className="w-6 h-6 text-gray-500" />
              </div>
              <div className="text-sm font-medium text-gray-900">{label}</div>
              <div className="text-xs text-gray-500">
                Drag & drop or click to browse
              </div>
            </>
          )}
        </div>
      </div>
      {selectedFile && (
        <div className="mt-2 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedFile(null);
              if (onChange) onChange(null);
            }}
          >
            Change file
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
