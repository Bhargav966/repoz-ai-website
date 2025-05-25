import React, { useState } from "react";
// Remove Link import
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { productsMenu, servicesMenu, industriesMenu } from "./navigationData";
import { NavigationProps } from "./types";
import { link } from "fs";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import { a } from "node_modules/framer-motion/dist/types.d-B50aGbjN";
import ContactFormModal from "../../common/ContactForm"; // Import the modal

const DesktopNavigation = ({
  activeDropdown,
  handleMouseEnter,
  handleMouseLeave
}: NavigationProps) => {
  const navigate = useNavigate(); // Initialize navigate
  const toggleDropdown = (title: string) => {
    handleMouseEnter(title);
  };
  const [activeProduct, setActiveProduct] = useState(productsMenu[0]);
  const [activeService, setActiveService] = useState(servicesMenu[0]);
  const [activeIndustry, setActiveIndustry] = useState(industriesMenu[0]);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false); // State for modal visibility

  const handleIndustryImageClick = () => {
    if (activeIndustry && activeIndustry.href) {
      window.open(activeIndustry.href, "_self");
    }
  };

  const handleProductImageClick = () => {
    if (activeProduct && activeProduct.href) {
      window.open(
        activeProduct.href,
        activeProduct.title === "BI Migration" ? "_blank" : "_self"
      );
    }
  };

  const handleServiceImageClick = () => {
    if (activeService && activeService.href) {
      window.open(activeService.href, "_self");
    }
  };

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  return (
    <>
      <nav className="hidden lg:flex items-center space-x-8">
        {/* Products Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("Products")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`flex items-center text-gray-700 hover:text-repoz-blue transition-colors py-2 ${
              activeDropdown === "Products" ? "text-repoz-blue" : ""
            }`}
            onClick={() => toggleDropdown("Products")}
          >
            <span>Products</span>
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform ${
                activeDropdown === "Products" ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {activeDropdown === "Products" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 mt-2 w-[900px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-0">
                  {/* Left side – List of products */}
             
                  <div className="bg-gray-50 col-span-1 w-[350px]">
                    <div className="py-4">
                      {productsMenu.map((product, index) => {

                        const isAiAgents = product.title === "AI Agents";
                      

                        const content = (
                          <div className={`flex items-center px-6 py-4 hover:bg-gray-100 transition-colors ${
                            activeProduct.title === product.title ? "bg-gray-100" : ""
                          }`}>
                            <div className="text-blue-500 mr-3">
                              {product.icon && <product.icon className="h-6 w-6" />}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{product.title}</h3>
                              {product.description && (
                                <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                              )}
                            </div>
                          </div>
                        );
                      

                        return isAiAgents ? (
                          <div
                            key={index}
                            onMouseEnter={() => setActiveProduct(product)}
                          >
                            {content}
                          </div>
                        ) : (
                          <a
                            key={index}
                            href={product.href}
                            target={product.title === "BI Migration" ? "_blank" : product.title === "Salesforce Agentforce" ? undefined : "_blank"}
                            rel="noopener noreferrer"
                            onMouseEnter={() => setActiveProduct(product)}
                          >
                            {content}
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right side – Details and image for the active product */}
                  <div className="bg-white p-6 col-span-2 grid grid-cols-2">
                    {activeProduct && (
                      <>
                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-gray-900 uppercase">
                            {activeProduct.title}
                          </h4>
                          {activeProduct.description && (
                            <p className="text-sm text-gray-500 mb-4">
                              {activeProduct.description}
                            </p>
                          )}
                          <div className="space-y-2">
                            {activeProduct.children &&
                              activeProduct.children.map((child, idx) => (
                                <a
                                  key={idx}
                                  href={child.href}
                                  target={activeProduct.title === "BI Migration" || activeProduct.title === "AI Agents" ? "_blank" : undefined}                                  rel="noopener noreferrer"
                                  className="flex items-start group"
                                >
                                  {child.icon && (
                                    <span className="text-blue-500 mr-2 mt-0.5">
                                      <child.icon className="h-4 w-4" />
                                    </span>
                                  )}
                                  <div>
                                    <span className="block text-sm font-medium text-gray-900 group-hover:text-repoz-blue">
                                      {child.title}
                                    </span>
                                    {child.description && (
                                      <span className="block text-xs text-gray-500">
                                        {child.description}
                                      </span>
                                    )}
                                  </div>
                                </a>
                              ))}
                          </div>
                        </div>
                        <div className="flex flex-1 items-center justify-center cursor-pointer overflow-hidden" onClick={handleProductImageClick}>
                          {activeProduct.imageSrc && (
                            <img
                              src={activeProduct.imageSrc}
                              alt={activeProduct.title}
                              className="object-fit w-full h-full rounded-xl transform hover:scale-105 transition-transform duration-300"
                            />
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Services Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("Services")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`flex items-center text-gray-700 hover:text-repoz-blue transition-colors py-2 ${
              activeDropdown === "Services" ? "text-repoz-blue" : ""
            }`}
            onClick={() => toggleDropdown("Services")}
          >
            <span>Services</span>
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform ${
                activeDropdown === "Services" ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {activeDropdown === "Services" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 mt-2 w-[900px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-0">
                  {/* Left side – List of services */}
                  <div className="bg-gray-50 col-span-1 w-[350px]">
                    <div className="py-4">
                      {servicesMenu.map((service, index) => (
                        <a
                          key={index}
                          href={service.href}
                          
                          rel="noopener noreferrer"
                          onMouseEnter={() => setActiveService(service)}
                          className={`flex items-center px-6 py-4 hover:bg-gray-100 transition-colors ${
                            activeService.title === service.title ? "bg-gray-100" : ""
                          }`}
                        >
                          <div className="text-blue-500 mr-3">
                            {service.icon && <service.icon className="h-6 w-6" />}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{service.title}</h3>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                  {/* Right side – Details and image for the active service */}
                  <div className="bg-white p-6 col-span-2 grid grid-cols-2 h-full">
  {activeService && (
    <>
      <div className="space-y-3">
        <h4 className="font-medium text-sm text-gray-900 uppercase">
          {activeService.title}
        </h4>
        {activeService.description && (
          <p className="text-sm text-gray-500 mb-4">
            {activeService.description}
          </p>
        )}
        <div className="space-y-2">
          {activeService.children &&
            activeService.children.map((child, idx) => (
              <a
                key={idx}
                href={child.href}
                
                rel="noopener noreferrer"
                className="flex items-start group"
              >
                {child.icon && (
                  <span className="text-blue-500 mr-2 mt-5">
                    <child.icon className="h-4 w-4" />
                  </span>
                )}
                <div>
                  <span className="block text-sm font-medium text-gray-900 group-hover:text-repoz-blue mt-5">
                    {child.title}
                  </span>
                </div>
              </a>
            ))}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center cursor-pointer overflow-hidden" onClick={handleServiceImageClick}>
        {activeService.imageSrc && (
          <img
            src={activeService.imageSrc}
            alt={activeService.title}
            className="object-fit w-full h-full rounded-xl transform hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
    </>
  )}
</div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Industries Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("Industries")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`flex items-center text-gray-700 hover:text-blue-600 transition-colors py-2 ${
              activeDropdown === "Industries" ? "text-blue-600" : ""
            }`}
            onClick={() => toggleDropdown("Industries")}
          >
            <span>Industries</span>
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform ${
                activeDropdown === "Industries" ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {activeDropdown === "Industries" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 mt-2 w-[820px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-0">
                  {/* Left side – List of industries */}
                  <div className="bg-gray-50 col-span-1 w-[350px]">
                    <div className="py-4">
                      {industriesMenu.map((industry, index) => (
                        <a
                          key={index}
                          href={industry.href}
                          
                          rel="noopener noreferrer"
                          onMouseEnter={() => setActiveIndustry(industry)}
                          className={`flex items-center px-6 py-4 hover:bg-gray-100 transition-colors ${
                            activeIndustry.title === industry.title ? "bg-gray-100" : ""
                          } cursor-pointer`}
                        >
                          <div className="text-blue-500 mr-3">
                            {industry.icon && <industry.icon className="h-6 w-6" />}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{industry.title}</h3>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                  {/* Right side – Details and image for the active industry */}
                  
<div className="bg-white p-6 col-span-2 grid grid-cols-2">
  {activeIndustry && (
    <>
      <div className="space-y-3">
        <h4 className="font-medium text-sm text-gray-900 uppercase">
          {activeIndustry.title}
        </h4>
        {activeIndustry.description && (
          <div className="text-sm text-gray-500 mb-4 space-y-2">
            {(() => {
              const firstPeriodIndex = activeIndustry.description.indexOf('. ');
              if (firstPeriodIndex === -1) {
                return <p>{activeIndustry.description}</p>;
              }
              const firstPara = activeIndustry.description.substring(0, firstPeriodIndex + 1);
              const secondPara = activeIndustry.description.substring(firstPeriodIndex + 2);
              return (
                <>
                  <p>{firstPara}</p>
                  <p>{secondPara}</p>
                </>
              );
            })()}
          </div>
        )}
      </div>
      <div className="flex items-center justify-center cursor-pointer w-full h-full" onClick={handleIndustryImageClick}>
        {activeIndustry.imageSrc && (
          <img
            src={activeIndustry.imageSrc}
            alt={activeIndustry.title}
            className="object-fit w-full h-full rounded-xl transform hover:scale-105 transition-transform duration-300"
          />
        )}
      </div>
    </>
  )}
</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Blog Link */}
        <div>
          <Link
              
            to="/blog"
            className="text-gray-700 hover:text-repoz-blue transition-colors py-2"
          >
            Blog
          </Link>
        </div>
        {/*Career Link */}
        <div>
          <Link
          
          to="https://recruito-a7da453324b2.herokuapp.com/dashboard"
          className="text-gray-700 hover:text-repoz-blue transition-colors py-2"
          >Careers</Link>
        </div>
        {/* Contact Link */}
        <div>
          <Link 
          
          to="/Contact"
          >
          Contact</Link>
        </div>
      </nav>
      
    </>
  );
};

export default DesktopNavigation;