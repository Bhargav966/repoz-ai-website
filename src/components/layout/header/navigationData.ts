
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
        title: "Smart-Ai-Migrator",
        description: "Seamlessly migrate your Tableau dashboards to Power BI with minimal disruption and maximum accuracy.",
        href: "/try-for-free",
        icon: Code,
        subChildren: []
      },
      {
        title: "Meta-Insight",
        description: "Complete analysis of your source platform",
        href: "/try-for-free",
        icon: BarChart3,
        subChildren: []
      },
      {
        title: "ReportEstimator",
        description: "Quick estimates for migrating from various BI platforms",
        href: "/try-for-free",
        icon: BadgeCheck,
        subChildren: []
      },
      
      {
        title: "LineageX",
        description: "Interactive visualization of data flow and dependencies.",
        href: "/try-for-free",
        icon: PieChart,
        subChildren: []
      },
    ],
    imageSrc: "https://www.mu-sigma.com/wp-content/uploads/2024/12/Casestudy-Thumbnails-v2_Key-Steps-for-Seamless-BI-Platform-Migration-A-Guide-to-Data-Driven-Success.jpg",
    subChildren: []
  },
  {
    title: "Agent Studio Implementation",
    href: "/products/agent-studio-implementation",
    icon: BrainCircuit,
    description: "Deploy AI agents to automate tasks, streamline workflows,and boost productivity across your business.",
    children: [
      // {
      //   title: "Intelligent Agents",
      //   description: "AI-powered agents for business workflows",
      //   href: "/products/Agentforce/intelligent-agents",
      //   icon: BrainCircuit
      // },
      // {
      //   title: "Agent Studio",
      //   description: "Build and customize your own agents",
      //   href: "/products/Agentforce/studio",
      //   icon: Code
      // },
      // {
      //   title: "Industry Solutions",
      //   description: "Tailored agent solutions by industry",
      //   href: "/products/Agentforce/solutions",
      //   icon: Building
      // }
      {
        description: "Agent Studio enables organizations to build, train, and deploy intelligent agents tailored to their specific workflows. With its intuitive interface and low-code tools, teams can quickly implement automation, integrate with enterprise systems, and optimize operations across various industries.",
        title: "",
        href: "",
        subChildren: []
      }
    ],
    imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg",
    subChildren: []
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
        icon: PieChart,
        subChildren: []
      },
      {
        title: "Bi and Data Engineering",
        description: "AI-powered report combining seamless BI with automated Data Engineering insights using just a single prompt.",
        href: "/products/ai-agents",
        icon: Code2Icon,
        subChildren: []
      },
      {
        title:"Copilot Agent",
        description: "AI-powered agent that integrates with Microsoft Copilot to enhance data analysis and reporting.",
        href: "https://copilotstudio.microsoft.com/environments/Default-b0bb4b52-58d1-4d0d-b9fd-d852621e22dd/bots/cr0a0_agent3PPOLX/canvas?__version__=2&enableFileAttachment=true",
        icon: Code,
        subChildren: []
      }
    ],
    imageSrc: "https://cdn.analyticsvidhya.com/wp-content/uploads/2024/11/Using-AI-Agents-to-Create-Customized-Customer-Experiences-1.webp",
    subChildren: []
  }
];

export const servicesMenu: MenuItem[] = [
  {
    title: "Agentic Analytics",
    href: "/services/agentic-analytics",
    icon: Bot,
    children: [
      {
        title: "Tableau Next with Agentforce", href: "/services/agentic-analytics/tableau-next-agentforce", icon: ArrowUpRight,
        subChildren: []
      },
      {
        title: "Microsoft Copilot Data Agent", href: "/services/agentic-analytics/microsoft-copilot-data-agent", icon: Code,
        subChildren: []
      }
    ],
    imageSrc: "https://www.damcogroup.com/wp-content/uploads/2024/12/salesforce-agentforce-platform.jpg",
    subChildren: []
  },
  {
    title: "Tableau",
    href: "/services/tableau",
    icon: BarChart3,
    children: [
      {
        title: "Tableau Next", href: "/services/tableau/next", icon: ArrowUpRight,
        subChildren: []
      },
      {
        title: "Tableau Server to Cloud Migration", href: "/services/tableau/tableau-server-to-cloud", icon: Cloud,
        subChildren: []
      },
      {
        title: "Tableau Accelerators", href: "/services/tableau/tableau-accelerators", icon: LineChart,
        subChildren: []
      },
      {
        title: "Consulting", href: "/services/tableau/consulting", icon: Briefcase,
        subChildren: []
      },
      {
        title: "Tableau Gallery", href: "/services/tableau/gallery", icon: LayoutDashboard,
        subChildren: []
      }
    ],
    imageSrc: "https://miro.medium.com/v2/resize:fit:780/1*3rt9Poxf3YgAIJCfA1am1w.jpeg",
    subChildren: []
  },
  {
    title: "Power BI",
    href: "/services/power-bi",
    icon: LineChart,
    children: [
      {
        title: "Power Platform", href: "/services/power-bi/platform", icon: LayoutDashboard,
        subChildren: []
      },
      {
        title: "Fabric Migration", href: "/services/power-bi/fabric-migration", icon: Cloud,
        subChildren: []
      },
      {
        title: "Implementation", href: "/services/power-bi/implementation", icon: Code,
        subChildren: []
      },
      {
        title: "Consulting", href: "/services/power-bi/consulting", icon: Briefcase,
        subChildren: []
      },
      {
        title: "Gallery", href: "/services/power-bi/gallery", icon: LayoutDashboard,
        subChildren: []
      }
    ],
    imageSrc: "https://static.wixstatic.com/media/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png/v1/fill/w_568,h_252,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/132e12_8d634ab29cfb4c46b8d3a4e245fec3fd~mv2.png",
    subChildren: []
  },
  {
    title: "Salesforce",
    href: "/services/salesforce",
    icon: Cloud,
    children: [
      {
        title: "Data Cloud", href: "/services/salesforce/data-cloud", icon: Database,
        subChildren: []
      },
      {
        title: "Agentforce", href: "/services/salesforce/agentforce", icon: BrainCircuit,
        
        subChildren: [
          {
            title: "Intelligent Agents",
            description: "AI-powered agents for business workflows",
            href: "/products/Agentforce/intelligent-agents",
            icon: BrainCircuit,
            subChildren: []
          },
          {
            title: "Agent Studio",
            description: "Build and customize your own agents",
            href: "/products/Agentforce/studio",
            icon: Code,
            subChildren: []
          },
          {
            title: "Industry Solutions",
            description: "Tailored agent solutions by industry",
            href: "/products/Agentforce/solutions",
            icon: Building,
            subChildren: []
          }
        ],
        
      },
      {
        title: "Consulting", href: "/services/salesforce/consulting", icon: Briefcase,
        subChildren: []
      }
    ],
    imageSrc: "https://silverlinecrm.com/wp-content/uploads/2023/07/AdobeStock_589427987-1024x640.jpeg",
    subChildren: []
  },
  {
    title: "Snowflake",
    href: "/services/snowflake",
    icon: Database,
    children: [
      {
        title: "Data Warehouse", href: "/services/snowflake/data-warehouse", icon: Database,
        subChildren: []
      },
      {
        title: "Implementation", href: "/services/snowflake/implementation", icon: Code,
        subChildren: []
      },
      {
        title: "Optimization", href: "/services/snowflake/optimization", icon: BarChart3,
        subChildren: []
      },
      {
        title: "Consulting", href: "/services/snowflake/consulting", icon: Briefcase,
        subChildren: []
      }
    ],
    imageSrc: "https://www.datameer.com/wp-content/uploads/2021/08/How-to-Optimize-Your-Data-Stack-on-Snowflake.png--924x512.png",
    subChildren: []
  },
  {
    title: "AI Consulting",
    href: "/services/ai-consulting",
    icon: BrainCircuit,
    children: [
      {
        title: "AI Transformation", href: "/services/ai-consulting/transformation", icon: ArrowUpRight,
        subChildren: []
      },
      {
        title: "Implementation", href: "/services/ai-consulting/implementation", icon: Code,
        subChildren: []
      },
      {
        title: "Strategy", href: "/services/ai-consulting/strategy", icon: Briefcase,
        subChildren: []
      }
    ],
    imageSrc: "https://i0.wp.com/www.colaberry.com/wp-content/uploads/2023/11/ai-data-analytics-scaled.jpeg?resize=2000%2C1200&ssl=1",
    subChildren: []
  },
  
];

export const industriesMenu: MenuItem[] = [
  {
    title: "Finance",
    href: "/industries/finance",
    icon: Briefcase,
    description: "Analytics is revolutionizing the finance sector by enabling data-driven decision-making and optimizing financial processes. By leveraging advanced analytical techniques, finance professionals can forecast trends, assess risks, and make strategic investment decisions with greater accuracy.",
    imageSrc: "https://media.istockphoto.com/id/1488294044/photo/businessman-works-on-laptop-showing-business-analytics-dashboard-with-charts-metrics-and-kpi.jpg?s=612x612&w=0&k=20&c=AcxzQAe1LY4lGp0C6EQ6reI7ZkFC2ftS09yw_3BVkpk=",
    subChildren: []
  },
  {
    title: "Healthcare",
    href: "/industries/healthcare",
    icon: Users,
    description: "Analytics is playing a pivotal role in healthcare by enhancing patient care, optimizing operational efficiency, and supporting medical research. Through advanced data analysis, healthcare providers can make more informed decisions, predict disease outbreaks, and personalize treatment plans.",
    imageSrc: "https://img.freepik.com/free-vector/medical-infographic-with-photo_52683-34055.jpg?t=st=1743576169~exp=1743579769~hmac=0d8e6ab2b0b59ba03b25765c9ff69610f75bf45dd7e65bd89ec9396ce41ab3f6&w=1380",
    subChildren: []
  },
  {
    title: "Retail",
    href: "/industries/retail",
    icon: Building,
    description: "Analytics is transforming the retail industry by enabling data-driven strategies that enhance customer experiences, optimize inventory management, and increase profitability. By analyzing customer data, retailers gain insights into buying behaviors, preferences, and trends, allowing them to tailor marketing campaigns and improve customer satisfaction.",
    imageSrc: "https://media.istockphoto.com/id/1387134070/photo/smart-store-management-systems-concept.jpg?s=612x612&w=0&k=20&c=zkk0Bxn5wvdL9SBlmAYx-hrZ_v_lQPxWVfocTj0HtHg=",
    subChildren: []
  },
  {
    title: "Manufacturing",
    href: "/industries/manufacturing",
    icon: Building,
    description: "Analytics is reshaping the manufacturing sector by driving efficiency, improving quality control, and enhancing decision-making processes. By analyzing data from production lines and equipment, manufacturers can predict maintenance needs, reduce downtime, and enhance overall productivity",
    imageSrc: "https://media.istockphoto.com/id/1475028474/photo/mature-man-energy-lecture-a.jpg?s=612x612&w=0&k=20&c=HUPnusa0Jni7pEUWy25dcymVfGO6KqlaZkhz0-V_Cd4=",
    subChildren: []
  },
  {
    title: "Human Resources",
    href: "/industries/hr",
    icon: Users,
    description: "Analytics is revolutionizing human resource management by enabling data-driven decisions related to recruitment, performance management, employee engagement, and retention. By analyzing workforce data, HR professionals can identify trends, optimize hiring strategies, and make informed decisions about talent management",
    imageSrc: "https://media.istockphoto.com/id/1437232420/vector/people-analytics-and-hr-analytics-concept-3d-illustration.jpg?s=612x612&w=0&k=20&c=EiMsHxI9xqQ0jPmEANEAeJLVAJiwHvfCQ00Yl7bF480=",
    subChildren: []
  }
];
export const careersMenu:MenuItem[] = [
  {
    title: "Open Positions",
    subChildren: [],
    href: "https://recruito-a7da453324b2.herokuapp.com/dashboard"
  }
]