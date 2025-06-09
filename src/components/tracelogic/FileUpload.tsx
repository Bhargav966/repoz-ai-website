import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, FileUp } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface FileUploadProps {
  onFileProcessed: (lineageData: Record<string, any>) => void;
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({
  onFileProcessed,
  isLoading,
  setIsLoading
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedDataSource, setSelectedDataSource] = useState('Tableau');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const uploadFile = async (file: File) => {
    setIsLoading(true);
    setFileName(file.name);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('dataSource', selectedDataSource); // Include the selected data source

      const response = await fetch(
        'https://agentic-workflow-1f0f4ce3fa8c.herokuapp.com/lineage/lineage-tree',
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(`Upload failed with status: ${response.status}`);
      }

      const data = await response.json();
      onFileProcessed(data);
      toast.success('File processed successfully');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to process file. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle>Upload Tableau File</CardTitle>
        <CardDescription>
        Upload TWB <span className='text-blue-500'>(Metadata)</span> file to visualize the Calculation lineage and dependency tree.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex justify-end mb-4"> {/* Added this div to align to the right */}
          <RadioGroup defaultValue="Tableau" onValueChange={setSelectedDataSource}>
            <div className="grid grid-cols-5 gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Tableau" id="tableau" className='text-blue-500' />
                <Label htmlFor="tableau">Tableau</Label>
              </div>
              <div className="flex items-center space-x-2" title='Please Contact for a Demo'>
                <RadioGroupItem value="Cognos" id="cognos" disabled className='text-blue-500' />
                <Label htmlFor="cognos" className="cursor-not-allowed opacity-50">Cognos</Label>
              </div>
              <div className="flex items-center space-x-2" title='Please Contact for a Demo'>
                <RadioGroupItem value="MSTR" id="mstr" disabled className='text-blue-500' />
                <Label htmlFor="mstr" className="cursor-not-allowed opacity-50">MSTR</Label>
              </div>
              <div className="flex items-center space-x-2" title='Please Contact for a Demo'>
                <RadioGroupItem value="BOBJ" id="bobj" disabled className='text-blue-500' />
                <Label htmlFor="bobj" className="cursor-not-allowed opacity-50">BOBJ</Label>
              </div>
              <div className="flex items-center space-x-2" title='Please Contact for a Demo'>
                <RadioGroupItem value="Qlik" id="qlik" disabled className='text-blue-500' />
                <Label htmlFor="qlik" className="cursor-not-allowed opacity-50">Qlik</Label>
              </div>
            </div>
          </RadioGroup>
        </div>

        <div
          className={`
            border-2 border-dashed rounded-lg p-6 transition-all flex flex-col items-center justify-center
            ${dragActive ? 'border-primary bg-primary/10' : 'border-blue-500 hover:border-primary/50'}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleChange}
            accept=".twb,.twbx" // Specify accepted file types for Tableau
          />

          <div className="text-center">
            <FileUp className="mx-auto h-12 w-12 text-gray-400 mb-3" />
            <div className="mt-2">
              <label
                htmlFor="file-upload"
                className="cursor-pointer text-sm font-medium text-primary hover:text-primary/80"
              >
                <span>Choose a file</span>
              </label>
              <span className="text-sm text-gray-500"> or drag and drop</span>
            </div>
            {fileName && (
              <p className="mt-2 text-sm text-gray-500">
                Selected: {fileName}
              </p>
            )}
            {isLoading && (
              <p className="mt-2 text-sm text-primary">
                Processing file...
              </p>
            )}
          </div>

          <Button
            type="button"
            className="mt-4 bg-blue-500"
            onClick={() => document.getElementById('file-upload')?.click()}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Upload File'}
            <Upload className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FileUpload;