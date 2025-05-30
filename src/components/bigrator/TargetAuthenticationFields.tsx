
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
            <Input disabled type="password" placeholder="Enter the API key" style={{ filter: "blur(4px)" }}/>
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
              <label className="text-sm font-medium">Tenant ID</label>
              <Input disabled placeholder="Enter Tenant ID" style={{ filter: "blur(4px)" }}/>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Client Secret</label>
              <Input disabled type="password" placeholder="Enter Client Secret" style={{ filter: "blur(4px)" }}/>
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
            <Input disabled type="password" placeholder="Bhargav@123" style={{ filter: "blur(4px)" }}/>
          </div>
        </>
      )}
      {authenticationType === 'oauth' && (
        <div className="space-y-2">
          <label className="text-sm font-medium">OAuth Token</label>
          <Input disabled placeholder="Bearer ya29.a0AfH6SM..." style={{ filter: "blur(4px)" }}/>
        </div>
      )}
      {authenticationType === 'selectfile' && null}
    </div>
  );
};

export default AuthenticationFields;
