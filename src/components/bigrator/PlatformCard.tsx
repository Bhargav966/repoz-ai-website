import React from 'react';
import { cn } from "@/lib/utils"; // Assuming "@/lib/utils" is correctly configured for your project

// Updated Platform type
export type Platform = 'tableau' | 'powerbi' | 'qlik' | 'businessobjects' | 'cognos' | 'microstrategy' | 'oracle' | 'ssrs' | 'looker';

interface PlatformCardProps {
  platform: Platform;
  type: 'source' | 'target';
  selected?: boolean;
  onClick?: () => void;
}

const platformData = {
  tableau: {
    name: 'Tableau',
    icon: <img width="30" height="30" src="https://img.icons8.com/color/48/tableau-software.png" alt="tableau-software"/>
  },
  powerbi: {
    name: 'Power BI',
    icon: <img width="48" height="48" src="https://img.icons8.com/fluency/48/power-bi-2021.png" alt="power-bi-2021"/>
  },
  qlik: {
    name: 'Qlik',
    icon: <img width="48" height="48" src="https://www.svgrepo.com/show/374022/qlikview.svg" alt="qlikview"/>
  },
  businessobjects: {
    name: 'Business Objects',
    icon: <img width="48" height="48" src="https://img.icons8.com/color/48/sap.png" alt="sap"/>
  },
  cognos: {
    name: 'Cognos',
    icon: <img width="48" height="48" src="https://logowik.com/content/uploads/images/ibm-cognos5039.logowik.com.webp" alt="ibm-cognos"/>
  },
  microstrategy: {
    name: 'MicroStrategy',
    icon: <img width="48" height="48" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAArlBMVEX////pKSzCISb3xcboDhPg4uLqxMXAEhnafoC/AAbo6erCHiPELTH45OXoHCDUbG/ACxPelpfgnJ7xhIbBFhzqPUDxmpvn6OniztD7///x8vLpISX84uL5zM3xgYLtX2H72Nnvb3HoAADkKCv56ur78/PJQUTuvr/LODzMSk3pMTTwkpPqzs/tRknsT1HmNTjoUFPgUlXs3t/cQETWGyDSJCjbh4rSY2fPMDPaCBCsqMMLAAADaUlEQVR4nO3dXV8SQRSA8V2kkNl2oQIrkVcXNcssDa3v/8WC5GXRWQaTOTNMz3Prudj/7wwLdbEbRURERERERERERERERERERERERERERETLTroHtuueuOOlvX47q9oua/d7qRPfYDjKOrFEnWw0HMgDjzqZCO+hrHMkDRxK+v4ah8LAqjAwjquixCPpDc7KBA/qQOYO87jOQEwo/iF8SO6jmI6cAON4JPW92HOzwukSe0LCvpuP4fSD2JcBnrQdAeO4LfMbtevqkE6PaVdEeCD/bb+oeoAQIUKECBEiRIhwJ8LOohdMeCe8bL+8y628joTZl+JfPy06frVKGSe+Xm3zLxZXQv3/gRWv/9g8kV5tscV9E6q1LafX5i3utzDKvxmJey6M8mvTQd13YZSatrj3wulB3bzF/ReabjcBCKP8+ybivgm1vwnG7Q0HNQjhxi16JvxgFCqdcEos3aJvQmUSFiaKv1zzdtkWvRMqo1DphNH4RwnRP6EyCpVOWHq78VCojEKlE5bdbnwUKqNQ6YTTg6rbopdCZRQqnTDKbzVb9FOojEKlE2pvN54KlVGodMJofPvkoHomVMtKv/FXExphlD/Zol/Cm4+rbv5tIn+8RVfC99qxt81kUfNQO3FYmHinnWj89FtYWVQrEdaWE2XC1iR4YWUSvHCNGKawSAxUWCCGKlwRgxUuieEKF8SAhXNiyMIHYtDCShK8sDI5DV043WLowkoSvLBSD1/4emeKTSGchxDhLISWQjgPIcJZCC2FcB5ChLMQWgrhPIQIZyG0FMJ5CBHOQmgphPMQIpyF0FL/n7DTSzXld6vrbzVy3UTh+mt3uon03g9hHP96o2nt0nQDz51wKYwTTWuXpht47oRTYfzkWuzkUHgqQ3QoFNqiU6EI0a1Q4qC6FUps0bXQ/hZdC+0TnQutE90LbRM9EManIQg3P4PWKlFIaHiOsE1iTUZoeha0vc9icib0QG/T87ytbbF1LwM0P5PdFrF+LiQ0P1ffDjG5GEsJze9GsEJsiq1wm/dbWCA2G3LAbd5RsnNi7bPYGX0gSm+xKQzc5l1Bkx36kmZDGrjN+552tcWkVb8QvMkUMr6z63d9F9XO7s/lF7jI8N611zvJzTvJiIiIiIiIiIiIiIiIiIiIiIiIiIiIyM/+AKMYpvJH/f6XAAAAAElFTkSuQmCC" alt="microstrategy logo"/>
  },
  oracle: {
    name:'Oracle',
    icon: <img width="48" height="48" src="https://img.icons8.com/color/48/oracle-logo.png" alt="oracle-logo"/>
  },
  ssrs: {
    name:'SSRS',
    icon: <img width="48" height="48" src="https://jbarber2016.gallerycdn.vsassets.io/extensions/jbarber2016/vsts-ssrs-deploy/1.0.1/1568049475931/Microsoft.VisualStudio.Services.Icons.Default" alt="ssrs"/>
  },
  looker: {
    name: 'Looker',
    icon: <img width="48" height="48" src="https://img.icons8.com/color/48/google-looker.png" alt="google-looker"/>
  }
};

const PlatformCard: React.FC<PlatformCardProps> = ({ platform, type, selected = false, onClick }) => {

  const data = platformData[platform];


  if (!data) {
    console.error(`Unknown platform: ${platform}`);
    return null; 
  }

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('platform', platform);
    e.dataTransfer.setData('type', type);
  };

  return (
    <div
      className={cn(
        "p-[20px] hover:bg-[#f1f5f9] border border-gray-200 cursor-move flex items-center gap-3 mb-3",
        selected && "border-2 border-blue-500" 
      )}
      draggable
      onDragStart={handleDragStart}
      onClick={onClick}
    >
      <div className={cn("w-10 h-10 rounded-sm flex items-center justify-center text-white")}>
        {/* Render the icon from the fetched data */}
        <span className="text-xl">{data.icon}</span> {/* text-xl might affect icon size, consider removing if icons have fixed sizes */}
      </div>
      {/* Render the platform name */}
      <span className="font-medium">{data.name}</span>
    </div>
  );
};

export default PlatformCard;