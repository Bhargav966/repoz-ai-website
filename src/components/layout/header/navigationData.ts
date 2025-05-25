
import { 
  BarChart3,
  Database,
  Server,
  Code,
  BrainCircuit,
  Users,
  Building,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  Tablet,
  Cloud,
  ArrowUpRight,
  Bot,
  ExternalLink,
  PieChart,
  FileIcon,
  Table2,
  Package,
  Code2Icon
} from "lucide-react";
import { MenuItem } from "./types";

export const productsMenu: MenuItem[] = [
  {
    title: "BI Migration",
    href: "/bi-migration",
    icon: BarChart3,
    description: "Seamlessly migrate your business intelligence tools",
    children: [
      {
        title: "Meta-Insight",
        description: "Complete analysis of your source platform",
        href: "/try-for-free",
        icon: BarChart3,
      },
      {
        title: "ReportEstimator",
        description: "Quick estimates for migrating from various BI platforms",
        href: "/try-for-free",
        icon: BadgeCheck,
      },
      {
        title: "Auto Test",
        description: "Navigating your testing journey smoothly.",
        href: "/try-for-free",
        icon: Code,
      },
      {
        title: "LineageX",
        description: "Interactive visualization of data flow and dependencies.",
        href: "/try-for-free",
        icon: PieChart,
      },
    ],
     imageSrc: "https://www.mu-sigma.com/wp-content/uploads/2024/12/Casestudy-Thumbnails-v2_Key-Steps-for-Seamless-BI-Platform-Migration-A-Guide-to-Data-Driven-Success.jpg"
  },
  {
    title: "Salesforce Agentforce",
    href: "/products/agentforce",
    icon: BrainCircuit,
    description: "Deploy AI-powered agents to automate workflows",
    children: [
      {
        title: "Intelligent Agents",
        description: "AI-powered agents for business workflows",
        href: "/products/Agentforce/intelligent-agents",
        icon: BrainCircuit
      },
      {
        title: "Agent Studio",
        description: "Build and customize your own agents",
        href: "/products/Agentforce/studio",
        icon: Code
      },
      {
        title: "Industry Solutions",
        description: "Tailored agent solutions by industry",
        href: "/products/Agentforce/solutions",
        icon: Building
      }
    ],
    imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg"
  },
  {
    title: "AI Agents",
    href: "/products/ai-agents",
    icon: Bot,
    description: "Specialized AI agents for business intelligence",
    children: [
      {
        title: "Viz Agent",
        description: "AI-powered report with just a single prompt.",
        href: "/try-for-free",
        icon: PieChart
      },
      {
        title: "Bi and Data Engineering",
        description: "AI-powered report combining seamless BI with automated Data Engineering insights using just a single prompt.",
        href: "/products/ai-agents",
        icon: Code2Icon
      }
    ],
    imageSrc: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp" 
  }
];

export const servicesMenu: MenuItem[] = [
  {
    title: "Tableau",
    href: "/services/tableau",
    icon: BarChart3,
    children: [
      { title: "Tableau Next", href: "/services/tableau/next", icon: ArrowUpRight },
      { title: "Tableau Server to Cloud Migration", href: "/services/tableau/tableau-server-to-cloud", icon: Cloud },
      { title: "Tableau Accelerators", href: "/services/tableau/tableau-accelerators", icon: LineChart },
      { title: "Consulting", href: "/services/tableau/consulting", icon: Briefcase },
      { title: "Tableau Gallery", href: "/services/tableau/gallery", icon: LayoutDashboard }
    ],
    imageSrc: "https://miro.medium.com/v2/resize:fit:780/1*3rt9Poxf3YgAIJCfA1am1w.jpeg"
  },
  {
    title: "Power BI",
    href: "/services/power-bi",
    icon: LineChart,
    children: [
      { title: "Power Platform", href: "/services/power-bi/platform", icon: LayoutDashboard },
      { title: "Fabric Migration", href: "/services/power-bi/fabric-migration", icon: Cloud },
      { title: "Implementation", href: "/services/power-bi/implementation", icon: Code },
      { title: "Consulting", href: "/services/power-bi/consulting", icon: Briefcase },
      { title: "Gallery", href: "/services/power-bi/gallery", icon: LayoutDashboard }
    ],
    imageSrc: "https://static.wixstatic.com/media/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png/v1/fill/w_568,h_252,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png"
  },
  {
    title: "Salesforce",
    href: "/services/salesforce",
    icon: Cloud,
    children: [
      { title: "Data Cloud", href: "/services/salesforce/data-cloud", icon: Database },
      { title: "Agentforce", href: "/services/salesforce/agentforce", icon: BrainCircuit },
      { title: "Consulting", href: "/services/salesforce/consulting", icon: Briefcase }
    ],
    imageSrc: "https://silverlinecrm.com/wp-content/uploads/2023/07/AdobeStock_589427987-1024x640.jpeg"
  },
  {
    title: "Snowflake",
    href: "/services/snowflake",
    icon: Database,
    children: [
      { title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Database },
      { title: "Implementation", href: "/services/snowflake/implementation", icon: Code },
      { title: "Optimization", href: "/services/snowflake/optimization", icon: BarChart3 },
      { title: "Consulting", href: "/services/snowflake/consulting", icon: Briefcase }
    ],
    imageSrc: "https://www.datameer.com/wp-content/uploads/2021/08/How-to-Optimize-Your-Data-Stack-on-Snowflake.png--924x512.png" 
  },
  {
    title: "AI Consulting",
    href: "/services/ai-consulting",
    icon: BrainCircuit,
    children: [
      { title: "AI Transformation", href: "/services/ai-consulting/transformation", icon: ArrowUpRight },
      { title: "Implementation", href: "/services/ai-consulting/implementation", icon: Code },
      { title: "Strategy", href: "/services/ai-consulting/strategy", icon: Briefcase }
    ],
    imageSrc: "https://i0.wp.com/www.colaberry.com/wp-content/uploads/2023/11/ai-data-analytics-scaled.jpeg?resize=2000%2C1200&ssl=1"
  },
  {
    title: "SAP",
    href: "/services/sap",
    icon: Table2,
    children: [
      { title: "SAP Business Data Cloud", href: "/services/sap/business-data-cloud", icon: Cloud },
      { title: "Integration", href: "/services/sap/integration", icon: ExternalLink },
      { title: "Consulting", href: "/services/sap/consulting", icon: Briefcase }
    ],
    imageSrc: "https://osswalinfo.com/wp-content/uploads/2024/12/SAP-Analytics-Cloud.webp"
  }
];

export const industriesMenu: MenuItem[] = [
  {
    title: "Finance",
    href: "/industries/finance",
    icon: Briefcase,
    description:"Analytics is revolutionizing the finance sector by enabling data-driven decision-making and optimizing financial processes. By leveraging advanced analytical techniques, finance professionals can forecast trends, assess risks, and make strategic investment decisions with greater accuracy.",
    imageSrc:"https://media.istockphoto.com/id/1488294044/photo/businessman-works-on-laptop-showing-business-analytics-dashboard-with-charts-metrics-and-kpi.jpg?s=612x612&w=0&k=20&c=AcxzQAe1LY4lGp0C6EQ6reI7ZkFC2ftS09yw_3BVkpk="
  },
  {
    title: "Healthcare",
    href: "/industries/healthcare",
    icon: Users,
    description:"Analytics is playing a pivotal role in healthcare by enhancing patient care, optimizing operational efficiency, and supporting medical research. Through advanced data analysis, healthcare providers can make more informed decisions, predict disease outbreaks, and personalize treatment plans.",
    imageSrc:"https://img.freepik.com/free-vector/medical-infographic-with-photo_52683-34055.jpg?t=st=1743576169~exp=1743579769~hmac=0d8e6ab2b0b59ba03b25765c9ff69610f75bf45dd7e65bd89ec9396ce41ab3f6&w=1380",
  },
  {
    title: "Retail",
    href: "/industries/retail",
    icon: Building,
    description:"Analytics is transforming the retail industry by enabling data-driven strategies that enhance customer experiences, optimize inventory management, and increase profitability. By analyzing customer data, retailers gain insights into buying behaviors, preferences, and trends, allowing them to tailor marketing campaigns and improve customer satisfaction.",
    imageSrc:"https://media.istockphoto.com/id/1387134070/photo/smart-store-management-systems-concept.jpg?s=612x612&w=0&k=20&c=zkk0Bxn5wvdL9SBlmAYx-hrZ_v_lQPxWVfocTj0HtHg=",
  },
  {
    title: "Manufacturing",
    href: "/industries/manufacturing",
    icon: Building,
    description:"Analytics is reshaping the manufacturing sector by driving efficiency, improving quality control, and enhancing decision-making processes. By analyzing data from production lines and equipment, manufacturers can predict maintenance needs, reduce downtime, and enhance overall productivity",
    imageSrc:"https://media.istockphoto.com/id/1475028474/photo/mature-man-energy-lecture-a.jpg?s=612x612&w=0&k=20&c=HUPnusa0Jni7pEUWy25dcymVfGO6KqlaZkhz0-V_Cd4=",
  },
  {
    title: "Human Resources",
    href: "/industries/hr",
    icon: Users,
    description:"Analytics is revolutionizing human resource management by enabling data-driven decisions related to recruitment, performance management, employee engagement, and retention. By analyzing workforce data, HR professionals can identify trends, optimize hiring strategies, and make informed decisions about talent management",
    imageSrc:"https://media.istockphoto.com/id/1437232420/vector/people-analytics-and-hr-analytics-concept-3d-illustration.jpg?s=612x612&w=0&k=20&c=EiMsHxI9xqQ0jPmEANEAeJLVAJiwHvfCQ00Yl7bF480=",
  }
];
