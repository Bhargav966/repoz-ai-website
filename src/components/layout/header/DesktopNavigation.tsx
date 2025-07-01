import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { productsMenu, servicesMenu, industriesMenu,careersMenu } from "./navigationData";
import { NavigationProps } from "./types";
import { Link, useNavigate } from "react-router-dom";
import ContactFormModal from "../../common/ContactForm";

const DesktopNavigation = ({
  activeDropdown,
  handleMouseEnter,
  handleMouseLeave,
}: NavigationProps) => {
  const navigate = useNavigate();
  const toggleDropdown = (title: string) => {
    handleMouseEnter(title);
  };
  const [activeProduct, setActiveProduct] = useState(productsMenu[0]);
  const [activeService, setActiveService] = useState(servicesMenu[0]);
  const [activeIndustry, setActiveIndustry] = useState(industriesMenu[0]);
  const [activeCareers, setActiveCareers] = useState(careersMenu[0]);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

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
                            target={product.title === "BI Migration" ? "_blank" : product.title === "AI Agents" ? undefined : "_blank"}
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
                className="absolute left-0 mt-2 w-[950px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-0">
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
                                <div key={idx}>
                                  <a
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
                                      <span className=" text-sm text-gray-500 group-hover:text-repoz-blue mt-5">
                                        <div className="mt-4">{child.title}</div>
                                      </span>
                                    </div>
                                  </a>
                                      <span className=" text-sm text-gray-500 group-hover:text-repoz-blue mt-5">
                                        <div>{child.description}</div>
                                      </span>
                                  {/* Sub-children for Agentforce */}
                                  {child.title === "Agentforce Implementation Services" &&
                                    Array.isArray(child.subChildren) &&
                                    child.subChildren.length > 0 && (
                                      <div className="ml-6 mt-2 space-y-1">
                                        {child.subChildren.map((subChild, subIdx) => (
                                          <a
                                            key={subIdx}
                                            href={subChild.href}
                                            rel="noopener noreferrer"
                                            className="block text-sm text-gray-600 hover:text-repoz-blue"
                                          >
                                            {subChild.title}
                                          </a>
                                        ))}
                                      </div>
                                    )}
                                </div>
                              ))}
                          </div>
                        </div>
                        <div
                          className="flex flex-1 items-center justify-center cursor-pointer overflow-hidden"
                          onClick={handleServiceImageClick}
                        >
                          {activeService.imageSrc && (
                            <img
                              src={activeService.imageSrc}
                              alt={activeService.title}
                              className="object-fill w-full h-[75%] rounded-xl transform hover:scale-105 transition-transform duration-300"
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
            className={`flex items-center text-gray-700 hover:text-repoz-blue transition-colors py-2 ${
              activeDropdown === "Industries" ? "text-repoz-blue" : ""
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
                className="absolute left-0 mt-2 w-[900px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-0">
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
                          }`}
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
                  <div className="bg-white p-6 col-span-2 grid grid-cols-2 h-full">
                    {activeIndustry && (
                      <>
                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-gray-900 uppercase">
                            {activeIndustry.title}
                          </h4>
                          {activeIndustry.description && (
                            <p className="text-sm text-gray-500 mb-4">
                              {activeIndustry.description}
                            </p>
                          )}
                        </div>
                        <div
                          className="flex flex-1 items-center justify-center cursor-pointer overflow-hidden"
                          onClick={handleIndustryImageClick}
                        >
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

        
        {/* Company Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("Blog")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`flex items-center text-gray-700 hover:text-repoz-blue transition-colors py-2 ${
              activeDropdown === "Blog" ? "text-repoz-blue" : ""
            }`}
            onClick={() => toggleDropdown("Blog")}
          >
            <span>Company</span>
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform ${
          activeDropdown === "Blog" ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {activeDropdown === "Blog" && (
              <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 mt-2 w-[220px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
          <div className="bg-gray-50 w-full">
            <div className="py-4">
              <Link
                to="/demos"
                className="flex items-center px-6 py-3 hover:bg-gray-100 transition-colors text-gray-900"
              >
                Demo
              </Link>
              <Link
                to="/showcase"
                className="flex items-center px-6 py-3 hover:bg-gray-100 transition-colors text-gray-900"
              >
                Showcase
              </Link>
              <Link
                to="/blog"
                className="flex items-center px-6 py-3 hover:bg-gray-100 transition-colors text-gray-900"
              >
                Blog
              </Link>
            </div>
          </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Careers */}
        {/* Careers Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter("Careers")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`flex items-center text-gray-700 hover:text-repoz-blue transition-colors py-2 ${
              activeDropdown === "Careers" ? "text-repoz-blue" : ""
            }`}
            onClick={() => toggleDropdown("Careers")}
          >
            <span>Careers</span>
            <ChevronDown
              className={`ml-1 h-4 w-4 transition-transform ${
          activeDropdown === "Careers" ? "rotate-180" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {activeDropdown === "Careers" && (
              <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 mt-2 w-[200px] bg-white rounded-lg shadow-lg z-50 overflow-hidden"
              >
          <div className="grid grid-cols-1">
            <div className="bg-gray-50 w-full">
              <div className="py-4">
                {careersMenu.map((career, index) => (
            <a
              key={index}
              href={career.href}
              rel="noopener noreferrer"
              target="_blank"
              onMouseEnter={() => setActiveCareers(career)}
              className={`flex items-center px-6 py-4 hover:bg-gray-100 transition-colors ${
                activeCareers.title === career.title ? "bg-gray-100" : ""
              }`}
            >
              <div>
                <h3 className="font-medium text-gray-900">{career.title}</h3>
              </div>
            </a>
                ))}
              </div>
            </div>
          </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Contact */}
        <div>
          <Link to="/Contact"
          className="text-gray-700 hover:text-repoz-blue transition-colors py-2"
          >Contact</Link>
        </div>

        
      </nav>
    </>
  );
};

export default DesktopNavigation;
