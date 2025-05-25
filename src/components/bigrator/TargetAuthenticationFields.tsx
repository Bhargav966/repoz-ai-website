
import React from 'react';
import { Input } from "@/components/ui/input";
import { Platform } from './PlatformCard';

interface AuthenticationFieldsProps {
  authenticationType: string;
  platform: Platform;
}

const AuthenticationFields: React.FC<AuthenticationFieldsProps> = ({ 
  authenticationType, 
  platform 
}) => {
  if (platform === 'powerbi') {
    switch(authenticationType) {
      case 'apikey':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium">API Key</label>
            <Input type="password" placeholder="Enter the API key" />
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
              <label className="text-sm font-medium">Tenant ID</label>
              <Input placeholder="Enter Tenant ID" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Client Secret</label>
              <Input type="password" placeholder="Enter Client Secret" />
            </div>
          </div>
        );
      default:
        return null;
    }
  }
  
  // Default authentication fields for other platforms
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

export default AuthenticationFields;
