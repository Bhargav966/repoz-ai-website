import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Tag, Search, Filter } from 'lucide-react';
import  Footer  from '@/components/layout/Footer';
import  Header from '@/components/layout/header';

const blogPosts = [
  {
    id: 'ai-business-transformation',
    title: 'How AI is transforming Business Intelligence',
    excerpt: 'Explore the revolutionary impact of AI on data analysis, decision-making, and strategic planning in modern enterprises.',
    date: 'March 15, 2024',
    readTime: '5 min read',
    category: 'AI & Analytics',
    tags: ['AI', 'Business Intelligence', 'Analytics'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'data-migration-strategies',
    title: 'Seamless data migration strategies for 2024',
    excerpt: 'Learn proven techniques to migrate your business intelligence tools with minimal disruption and maximum efficiency.',
    date: 'February 28, 2024',
    readTime: '7 min read',
    category: 'Data Migration',
    tags: ['Data Migration', 'BI Tools', 'Cloud'],
    imageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'salesforce-ai-integration',
    title: 'Integrating AI with Salesforce Consulting: A game changer',
    excerpt: 'Discover how AI-powered agents can revolutionize your CRM strategy and drive unprecedented business growth.',
    date: 'January 20, 2024',
    readTime: '6 min read',
    category: 'Salesforce Consulting',
    tags: ['Salesforce Consulting', 'AI', 'CRM'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'bi-migration-case-study',
    title: 'Case Study: Fortune 500 BI migration success',
    excerpt: 'How a major corporation successfully migrated from legacy BI systems to modern analytics platforms with zero downtime.',
    date: 'April 2, 2024',
    readTime: '8 min read',
    category: 'Data Migration',
    tags: ['Case Study', 'Migration', 'Enterprise'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'tableau-power-bi',
    title: 'Tableau vs Power BI: Making the right choice',
    excerpt: 'An in-depth comparison of leading BI tools to help you determine which platform best suits your organization needs.',
    date: 'March 5, 2024',
    readTime: '10 min read',
    category: 'Business Intelligence',
    tags: ['Tableau', 'Power BI', 'Comparison'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'ai-agents-salesforce',
    title: 'Deploying AI Agents in Salesforce Consulting environments',
    excerpt: 'Step-by-step guide to implementing and optimizing AI agents within your existing Salesforce Consulting infrastructure.',
    date: 'February 12, 2024',
    readTime: '9 min read',
    category: 'AI & Analytics',
    tags: ['Salesforce Consulting', 'AI Agents', 'Implementation'],
    imageUrl: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
  }
];

const categories = [
  "All Posts",
  "Business Intelligence",
  "Data Migration",
  "AI & Analytics",
  "Salesforce Consulting",
  "Industry Insights"
];

const featuredPost = {
  id: 'bi-platform-migration',
  title: 'The Complete guide to BI Platform migration',
  excerpt: 'Everything you need to know about migrating your business intelligence platform successfully, from planning to execution and optimization.',
  date: 'April 10, 2024',
  readTime: '12 min read',
  category: 'Data Migration',
  tags: ['Migration', 'Business Intelligence', 'Strategy'],
  imageUrl: 'https://images.unsplash.com/photo-1579762593175-20226054cad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
};

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Posts");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All Posts" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Header */}
      <header className="w-full bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <Link to="/" className="mb-4 md:mb-0">
              <h1 className="text-3xl font-bold text-repoz-soft-black">
                Repoz <span className="text-repoz-blue">Blog</span>
              </h1>
            </Link>
            
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-repoz-blue"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>
          </div>
          
          <nav className="overflow-x-auto flex space-x-2 pb-2">
            {categories.map((category) => (
              <Button 
                key={category}
                variant="outline" 
                className={`rounded-full whitespace-nowrap ${
                  selectedCategory === category 
                    ? "border-repoz-blue text-repoz-blue bg-repoz-light-blue" 
                    : "border-gray-300 text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-8 py-12">
        {/* Featured Post */}
        <section className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-xl overflow-hidden shadow-medium"
          >
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={featuredPost.imageUrl} 
                  alt={featuredPost.title} 
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 bg-white p-8 md:p-12">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="bg-repoz-light-blue text-repoz-blue text-sm font-medium px-3 py-1 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="text-gray-500 text-sm">•</span>
                  <span className="text-gray-500 text-sm">{featuredPost.readTime}</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-repoz-soft-black">
                  {featuredPost.title}
                </h2>
                
                <p className="text-gray-600 mb-6">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">
                    {featuredPost.date}
                  </span>
                  
                  <Button 
                    asChild
                    variant="outline" 
                    size="sm"
                    className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300"
                  >
                    <Link  to="/blog">
                      Read Full Guide
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Post Grid */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-repoz-soft-black">
              {selectedCategory === "All Posts" ? "Latest Articles" : selectedCategory}
            </h2>
            <div className="flex items-center text-sm text-gray-500">
              <Filter className="h-4 w-4 mr-1" />
              <span>{filteredPosts.length} articles</span>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
              <Button 
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSelectedCategory("All Posts");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-medium overflow-hidden hover:shadow-xl transition-all"
                >
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h2 className="text-xl font-bold text-repoz-soft-black mb-3">
                      {post.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-4">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span 
                            key={tag} 
                            className="bg-repoz-light-blue text-repoz-blue text-xs px-2 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                        {post.tags.length > 2 && (
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                            +{post.tags.length - 2}
                          </span>
                        )}
                      </div>
                      
                      <Button 
                        asChild
                        variant="outline"
                        size="sm"
                        className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue"
                      >
                        <Link  to="/blog">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Newsletter Section */}
        <section className="mt-16">
          <div className="bg-gradient-to-br from-repoz-blue to-[#66B2FF] rounded-xl overflow-hidden shadow-xl">
            <div className="p-8 md:p-12 text-center text-white relative">
              {/* Background elements */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full -translate-y-24 translate-x-24"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full translate-y-32 -translate-x-32"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Stay updated with Business Intelligence insights
                </h2>
                
                <p className="text-white/80 mb-8 max-w-2xl mx-auto">
                  Subscribe to our newsletter for the latest trends in data migration, 
                  AI analytics, and business intelligence solutions.
                </p>
                
                <form className="max-w-md mx-auto">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-grow px-5 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                      required
                    />
                    <Button 
                      type="submit"
                      className="bg-white text-repoz-blue hover:bg-opacity-90 rounded-full px-6 py-3 font-medium transition-all h-[50px] hover:text-white"
                    >
                      Subscribe
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-white/70 text-sm mt-4">
                    We respect your privacy. Unsubscribe at any time.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
      
    </div>
  );
};

export default Blog;