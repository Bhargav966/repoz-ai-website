
import React from 'react';
import { Report, PowerBIReport, TableauReport } from '@/types';
import { cn } from '@/lib/utils';
import Button from './Button';

interface ReportCardProps {
  report: PowerBIReport | TableauReport;
  type: 'powerbi' | 'tableau';
  isSelected: boolean;
  onSelect: () => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ 
  report, 
  type, 
  isSelected, 
  onSelect 
}) => {
  const isPowerBI = type === 'powerbi';
  
  const brandColor = isPowerBI ? 'border-powerbi' : 'border-tableau';
  const bgColor = isPowerBI 
    ? 'bg-gradient-to-br from-[#F2C811]/10 to-transparent' 
    : 'bg-gradient-to-br from-[#E97627]/10 to-transparent';
  
  return (
    <div 
      className={cn(
        'report-card rounded-lg border p-4 shadow-sm transition-all animate-fade-in',
        'hover:shadow-md',
        isSelected ? `border-2 ${brandColor} shadow-md` : 'border-border',
        bgColor
      )}
    >
      <div className="mb-2 flex items-center">
        <span 
          className={cn(
            "inline-flex items-center justify-center text-xs font-medium h-5 px-2 rounded",
            isPowerBI 
              ? "bg-[#F2C811]/20 text-black" 
              : "bg-[#E97627]/20 text-white"
          )}
        >
          {isPowerBI ? 'Power BI' : 'Tableau'}
        </span>
        <div className="flex-grow"></div>
        <span className="text-xs text-muted-foreground">
          Modified: {report.lastModified}
        </span>
      </div>
      
      <h3 className="text-lg font-semibold mb-1">{report.name}</h3>
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {report.description}
      </p>
      
      {isPowerBI ? (
        <div className="text-xs text-muted-foreground mb-3">
          <div>Workspace: {(report as PowerBIReport).workspace}</div>
          <div>Last Refresh: {(report as PowerBIReport).refreshDate}</div>
        </div>
      ) : (
        <div className="text-xs text-muted-foreground mb-3">
          <div>Project: {(report as TableauReport).project}</div>
          <div>Site: {(report as TableauReport).site}</div>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <div className="text-xs text-muted-foreground">
          By {report.author}
        </div>
        <Button 
          variant={isPowerBI ? 'powerbi' : 'tableau'}
          size="sm"
          onClick={onSelect}
        >
          {isSelected ? 'Selected' : 'Select'}
        </Button>
      </div>
    </div>
  );
};

export default ReportCard;
