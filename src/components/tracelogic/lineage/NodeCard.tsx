import React from 'react';
import { cn } from '@/lib/utils';
import { NodeColorScheme } from '@/components/tracelogic/utils/nodeColors';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NodeCardProps {
  name: string;
  isMatch: boolean;
  hasChildren: boolean;
  childCount: number;
  hasError: boolean;
  colorScheme: NodeColorScheme;
  onClick: () => void;
}

const NodeCard: React.FC<NodeCardProps> = ({
  name,
  isMatch,
  hasChildren,
  childCount,
  hasError,
  colorScheme,
  onClick
}) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div
            className={cn(
              'node-card',
              'flex items-center h-10 px-3 rounded-lg border shadow-sm',
              colorScheme.light,
              colorScheme.border,
              isMatch ? 'ring-2 ring-yellow-400' : '',
              'cursor-pointer hover:shadow-md transition-shadow'
            )}
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            <span className="font-medium text-sm whitespace-nowrap overflow-hidden text-ellipsis max-w-[150px]">
              {name}
            </span>
            {hasChildren && (
              <span className="ml-2 text-xs bg-white/80 text-gray-700 px-2 py-0.5 rounded-full">
                {childCount}
              </span>
            )}
            {hasError && (
              <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                !
              </span>
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{name}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default NodeCard;
