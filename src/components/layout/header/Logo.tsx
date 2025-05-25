
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <div className="px-2">
        <img src="/logo.png" alt=""  className="h-[30px] "/>
      </div>
      <span className="font-bold text-2xl text-repoz-soft-black tracking-tight">
        REPOZ<span className="text-repoz-blue">.AI</span>
      </span>
    </Link>
  );
};

export default Logo;
