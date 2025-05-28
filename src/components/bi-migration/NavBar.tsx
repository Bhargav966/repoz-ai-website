import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from "@/components/ui/navigation-menu";
import { Package, BarChart, Code } from "lucide-react";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
  <div className="flex items-center gap-2">
    <div className="w-9 h-9">
      <div className="w-full h-full flex items-center justify-center">
        <img src="./logo.png" alt="Logo" />
      </div>
    </div>
    {/* New vertical text block */}
    <a href="/" className='cursor-pointer flex items-center gap-2'>
      <div className="flex flex-col">
      <span className="font-display text-xl font-bold text-migrator-black">REPOZ.<span className='text-blue-500'>AI</span></span>
      <span className="font-display text-sm font-semibold text-migrator-darkGray">Smart Ai Migrator</span>
    </div>
    </a>
  </div>



        <nav className="hidden md:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="flex items-center gap-10">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent hover:bg-transparent hover:text-migrator-blue text-sm font-medium text-migrator-darkGray transition-colors px-4 py-2">Products</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[600px] md:grid-cols-2 lg:w-[700px]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <a target='blank'
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-migrator-blue/10 to-migrator-lightBlue/10 p-6 no-underline outline-none focus:shadow-md"
                          href="/bi-migration"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium text-migrator-blue">
                            Migrator Suite
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Comprehensive BI migration solutions leveraging AI to transform your analytics ecosystem
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a target='_blank'
                          href="/try-for-free"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-migrator-blue" />
                            <div className="text-sm font-medium leading-none">Meta Insight</div>
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Complete analysis of your source platform for seamless migration
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a target='_blank'
                          href="/try-for-free"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="flex items-center gap-2">
                            <BarChart className="h-4 w-4 text-migrator-blue" />
                            <div className="text-sm font-medium leading-none">Report Estimator</div>
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Quick estimates for migrating from various BI platforms
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a target='_blank'
                          href="/try-for-free"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="flex items-center gap-2">
                            <Code className="h-4 w-4 text-migrator-blue" />
                            <div className="text-sm font-medium leading-none">Auto Test</div>
                          </div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Navigating your testing journey smoothly.
                          </p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <a href="#features" className="text-sm font-medium text-migrator-darkGray hover:text-migrator-blue transition-colors px-4 py-2">Features</a>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <a href="#how-it-works" className="text-sm font-medium text-migrator-darkGray hover:text-migrator-blue transition-colors px-4 py-2">How It Works</a>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <a href="#platforms" className="text-sm font-medium text-migrator-darkGray hover:text-migrator-blue transition-colors px-4 py-2">Platforms</a>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <a href="#pricing" className="text-sm font-medium text-migrator-darkGray hover:text-migrator-blue transition-colors px-4 py-2">Pricing</a>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-4">
          <a
            target='_blank'
            href="/try-for-free"
            className="px-5 py-2 rounded-full  text-white font-medium  bg-gradient-to-r from-[#007BFF] to-[#66B2FF] 
          hover:from-[#0056b3] hover:to-[#007BFF] 
          transition-all text-white font-medium 
          shadow-[0px_4px_30px_rgba(10,122,254,1.0)] 
          rounded-full transition-all duration-300"
          >
            Try for Free
          </a>
        </div>
      </div>
    </header>
  );
};

export default NavBar;