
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
            <Input type="password" placeholder="Enter The Tableau Api Key" />
          </div>
        );
      case 'oauth':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Token Name</label>
              <Input placeholder="Enter Token Name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Token Secret</label>
              <Input type="password" placeholder="Enter Token Secret" />
            </div>
          </div>
        );
      case 'basic':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input placeholder="Enter Username" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="Enter Password" />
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
            <Input type="password" placeholder="Enter the Qlik API key" />
          </div>
        );
      case 'oauth':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Client ID</label>
              <Input placeholder="Enter Client ID" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Client Secret</label>
              <Input type="password" placeholder="Enter Client Secret" />
            </div>
          </div>
        );
      case 'basic':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input placeholder="Enter Qlik username" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input type="password" placeholder="Enter password" />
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
          <Input type="password" placeholder="Enter API key" />
        </>
      )}
      {authenticationType === 'basic' && (
        <>
          <div className="space-y-2 mb-2">
            <label className="text-sm font-medium">Username</label>
            <Input placeholder="Enter username" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <Input type="password" placeholder="Enter password" />
          </div>
        </>
      )}
      {authenticationType === 'oauth' && (
        <div className="space-y-2">
          <label className="text-sm font-medium">OAuth Token</label>
          <Input placeholder="Enter OAuth token" />
        </div>
      )}
      {authenticationType === 'selectfile' && null}
    </div>
  );
};

export default SourceAuthenticationFields;
