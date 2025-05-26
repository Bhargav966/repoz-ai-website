// components/HubspotLoader.tsx
import { useEffect } from "react";

const HubspotLoader = () => {
  useEffect(() => {
    const scriptId = "hs-script-loader";
    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.src = "//js-na2.hs-scripts.com/242872722.js";
    script.async = true;
    script.defer = true;
    script.id = scriptId;
    document.body.appendChild(script);
  }, []);

  return null;
};

export default HubspotLoader;
