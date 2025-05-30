
import React from 'react';
import { Input } from "@/components/ui/input";
import { Platform } from './PlatformCard';

interface SourceAuthenticationFieldsProps {
  authenticationType: string;
  platform: Platform;
  targetPlatform: Platform;
}

const SourceAuthenticationFields: React.FC<SourceAuthenticationFieldsProps> = ({ 
  authenticationType, 
  platform,
  targetPlatform
}) => {
  // For Tableau source platform
  if (platform === 'tableau') {
    switch(authenticationType) {
      case 'apikey':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium">Tableau Api Key</label>
            <Input disabled type="password" placeholder="Enter The Tableau Api Key" style={{ filter: "blur(4px)" }}/>
          </div>
        );
      case 'oauth':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Token Name</label>
              <Input disabled placeholder="Enter Token Name" style={{ filter: "blur(4px)" }}/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Token Secret</label>
              <Input disabled type="password" placeholder="Enter Token Secret" style={{ filter: "blur(4px)" }}/>
            </div>
          </div>
        );
      case 'basic':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input disabled placeholder="Enter Username" style={{ filter: "blur(4px)" }}/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input disabled type="password" placeholder="Enter Password" style={{ filter: "blur(4px)" }}/>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  // For Qlik source platform
  if (platform === 'qlik') {
    switch(authenticationType) {
      case 'apikey':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium">Qlik API Key</label>
            <Input disabled type="password" placeholder="Enter the Qlik API key" style={{ filter: "blur(4px)" }}/>
          </div>
        );
      case 'oauth':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Client ID</label>
              <Input disabled placeholder="Enter Client ID" style={{ filter: "blur(4px)" }}/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Client Secret</label>
              <Input disabled type="password" placeholder="Enter Client Secret" style={{ filter: "blur(4px)" }}/>
            </div>
          </div>
        );
      case 'basic':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input disabled placeholder="Enter Qlik username" style={{ filter: "blur(4px)" }}/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input disabled type="password" placeholder="Enter password" style={{ filter: "blur(4px)" }}/>
            </div>
          </div>
        );
      default:
        return null;
    }
  }
  
  // Default authentication fields for other source platforms
  return (
    <div className="space-y-2">
      {authenticationType === 'apikey' && (
        <>
          <label className="text-sm font-medium">API Key</label>
          <Input disabled type="password" placeholder="Enter API key" style={{ filter: "blur(4px)" }}/>
        </>
      )}
      {authenticationType === 'basic' && (
        <>
          <div className="space-y-2 mb-2">
            <label className="text-sm font-medium">Username</label>
            <Input disabled placeholder="Bhargav1195" style={{ filter: "blur(4px)" }}/>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input
              disabled
              type="password"
              placeholder="Bhargav@123"
              style={{ filter: "blur(4px)" }}
              
            />
          </div>
        </>
      )}
      {authenticationType === 'oauth' && (
        <div className="space-y-2">
          <label className="text-sm font-medium">OAuth Token</label>
          <Input disabled placeholder="Bearer eyJhbGciOiJIUzI1..." style={{ filter: "blur(4px)" }}/>
        </div>
      )}
      {authenticationType === 'selectfile' && null}
    </div>
  );
};

export default SourceAuthenticationFields;
