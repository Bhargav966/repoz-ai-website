import React from "react";

interface FAQSectionProps {
  childChange: (value: string) => void;
}

const FAQSection: React.FC<FAQSectionProps> = ({ childChange }) => {
  const FAQValues = [
    "What tables are used in this report?",
    "How many parameters in workbook?",
    "Are there any Calculations?"
  ];

  const sendValues = (value: string) => {
    childChange(value);
  };

  return (
    <div className="space-y-4">
      <p className="text-muted-foreground italic mb-4">
        Ask any questions about your uploaded workbook(s)
      </p>
      <div className="space-y-3">
        {FAQValues.map((FAQValue, index) => (
          <button
            key={index}
            className="block w-fit text-left bg-gray-100 hover:bg-gray-200 text-blue-600 font-medium px-4 py-3 rounded-lg transition-colors"
            onClick={() => sendValues(FAQValue)}
          >
            {FAQValue}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
