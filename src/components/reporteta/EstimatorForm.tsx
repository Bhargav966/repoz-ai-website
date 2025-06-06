import { useState } from "react";
import { Button } from "@/components/ui/button";
import FileUpload from "./FileUpload";
import { ChevronRight } from "lucide-react";
import { uploadAndParseWorkbook } from "@/services/api"; // Import the API function

interface EstimatorFormProps {
  onResults: (data: any) => void; // Callback to pass results to parent
}

const EstimatorForm: React.FC<EstimatorFormProps> = ({ onResults }) => {
  const [source, setSource] = useState("Tableau");
  const [destination, setDestination] = useState("Any");
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) {
      alert("Please upload at least one file.");
      return;
    }
    setIsSubmitting(true);

    try {
      const apiResponse = await uploadAndParseWorkbook(files);
      if (apiResponse) {
        console.log("API Response:", apiResponse);
        onResults(apiResponse);
      } else {
        console.error("Failed to get data from the API.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Upload {source} Workbook Files
        </label>
        <FileUpload
          label={`Upload ${source} Files`}
          accept=".twb"
          onChange={setFiles}
        />
      </div>
      <div className="pt-2">
        <Button
          type="submit"
          className="w-full md:w-auto flex items-center justify-center gap-2 transition-all"
          disabled={files.length === 0 || isSubmitting}
        >
          {isSubmitting ? "Processing..." : "Submit"}
          {!isSubmitting && <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>
    </form>
  );
};

export default EstimatorForm;