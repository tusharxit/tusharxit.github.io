/**
 * ============================================================================
 *  PORTFOLIO DATA — Edit this single file to update your entire portfolio!
 *  After editing, save and refresh your browser (no build step needed).
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Tushar Popli",
    initials: "TP",
    greeting: "Hi, I'm",
    headlineRoles: [
      "Backend Developer",
      "Node.js & PHP Engineer",
      "REST API & Webhook Builder",
      "MySQL & PostgreSQL Developer",
      "AWS & DevOps Automator"
    ],
    experienceBadge: "Backend Developer · 2 Yrs",
    availability: "Open to opportunities & collaborations",
    location: "East Baldev Park, Delhi",
    email: "tusharpopli.it@gmail.com",
    phoneDisplay: "+91 84472 57393",
    phoneRaw: "+918447257393",
    linkedin: "https://www.linkedin.com/in/tusharpopli/",
    linkedinLabel: "linkedin.com/in/tusharpopli",
    github: "https://github.com/tusharxit",
    githubLabel: "github.com/tusharxit",
    photo: "profile.jpg",
    summaryShort:
      "Backend Developer with 2 years of experience building scalable web and mobile backends using Node.js, PHP, MySQL, PostgreSQL, and AWS — including Viblo.ai, a top-performing AI video platform serving 100,000+ creators.",
    summaryAbout: [
      "I'm a Backend Developer based in Delhi focused on building reliable, scalable server-side systems, REST APIs, webhook pipelines, and automated cloud deployments.",
      "Currently working as a Backend Developer at Vega6 Webware Technologies Pvt. Ltd., I build and maintain production web applications and Android mobile app backends using PHP, Node.js, and MySQL — powering products like Viblo.ai, one of my most successful projects with 100,000+ creators.",
      "From relational and NoSQL databases (MySQL, PostgreSQL, MongoDB, Redis) to serverless workflows on AWS Lambda, cPanel API automation, and Remotion video rendering, I focus on clean architecture that ships fast and holds up in production."
    ],
    highlights: [
      { value: "100K+", label: "Viblo.ai Creators", detail: "Top-performing project I built backend for" },
      { value: "2 yrs", label: "Experience", detail: "Production backend & API engineering" },
      { value: "4", label: "Key Projects", detail: "AI video, agents, automation & infra" },
      { value: "AWS", label: "Cloud & DevOps", detail: "EC2, Lambda, Docker & cPanel API" }
    ]
  },

  /**
   * Focus pillars shown in the About section
   */
  pillars: [
    {
      icon: "code",
      title: "Backend Architecture",
      description: "Scalable server-side systems and REST APIs using Node.js, Express.js, PHP, CodeIgniter, and Laravel."
    },
    {
      icon: "layers",
      title: "Databases & Caching",
      description: "Schema design, CRUD optimization, and query reliability across MySQL, PostgreSQL, MongoDB, and Redis."
    },
    {
      icon: "spark",
      title: "AI & Automation Pipelines",
      description: "Webhook triggers, third-party social API integrations, Remotion video rendering, and UGC/faceless video flows."
    },
    {
      icon: "shield",
      title: "Cloud, DevOps & Hosting",
      description: "Production deployments on AWS EC2, AWS Lambda, GCP, Nginx, Apache, Docker, and automated cPanel API provisioning."
    }
  ],

  /**
   * Work Experience (accurate from latest resume — Viblo.ai is listed under Projects, NOT as an employer)
   */
  experience: [
    {
      role: "Backend Developer",
      company: "Vega6 Webware Technologies Pvt. Ltd.",
      period: "Nov 2024 – Present",
      location: "Production Engineering",
      type: "Full-Time",
      summary:
        "Developing and maintaining scalable web applications and Android mobile app backends using PHP, Node.js, and MySQL as the primary database.",
      points: [
        "Developing and maintaining scalable web applications and Android mobile app backends using PHP, Node.js, and MySQL.",
        "Collaborating with cross-functional teams to improve system performance, scalability, and reliability.",
        "Designing optimized backend logic and integrating third-party APIs across production products including Viblo.ai (100,000+ creators).",
        "Deploying and maintaining production applications on cPanel-based servers."
      ],
      tags: ["PHP", "Node.js", "MySQL", "REST APIs", "cPanel"]
    },
    {
      role: "Software Developer (Backend)",
      company: "Digipanda Consulting Pvt. Ltd.",
      period: "May 2024 – Oct 2024",
      location: "Noida, India",
      type: "6 Months",
      summary:
        "Built CRUD web modules and assisted in debugging, testing, and enhancing backend services for reliability and scalability.",
      points: [
        "Assisted in debugging, testing, and enhancing backend services to ensure reliability and scalability.",
        "Participated in requirement analysis and contributed to feature enhancements in ongoing projects.",
        "Designed and implemented CRUD operations for multiple web modules, ensuring efficient database handling."
      ],
      tags: ["Backend Services", "CRUD Operations", "Debugging", "Databases"]
    }
  ],

  /**
   * Infrastructure & DevOps Experience (shown in Journey tab & Resume)
   */
  infrastructure: [
    "Deployed and managed production applications on AWS EC2 and cPanel-based servers.",
    "Implemented serverless workflows using AWS Lambda for background processing.",
    "Automated domain provisioning and hosting configuration using cPanel and cPanel API.",
    "Built backend logic enabling users to connect custom domains and auto-deploy applications via cPanel API.",
    "Integrated Remotion for dynamic video rendering and automated media generation workflows."
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Institute of Management Studies, Noida, India",
      period: "April 2021 – May 2024",
      score: "BCA Graduate",
      highlights: [
        "Focused on programming, relational databases, web technologies, and software engineering fundamentals."
      ]
    }
  ],

  /**
   * Projects — Viblo.ai leads as the #1 most successful / booming product project!
   */
  projects: [
    {
      id: "viblo-ai",
      title: "Viblo.ai",
      organization: "Most Successful Project · 100,000+ Creators",
      url: "https://viblo.ai",
      category: "Top Project",
      categories: ["Top Project", "Node.js", "AI & Automation"],
      accent: "cyan",
      summary:
        "My highest-impact project — worked on the backend to power UGC (User-Generated Content) and faceless video creation features on a platform that has boomed to more than 100,000+ creators.",
      role: "Backend Developer",
      highlights: [
        "Built and maintained core backend features using Node.js and MySQL enabling creators to generate UGC and faceless videos.",
        "Designed server-side workflows and database structures supporting fast, reliable video creation at scale.",
        "Played a key backend role in one of my most successful products — now used by 100,000+ creators."
      ],
      tech: ["Node.js", "MySQL", "REST APIs", "UGC & Faceless Video", "Video Automation"],
      previewType: "viblo-pipeline",
      previewCaption: "Backend flow powering UGC and faceless video creation for Viblo.ai's 100,000+ creators"
    },
    {
      id: "buzz-agents-ai",
      title: "BuzzAgentsAI",
      organization: "AI Social & Campaign Platform",
      category: "PHP & AI",
      categories: ["PHP & AI", "AI & Automation"],
      accent: "amber",
      summary:
        "Backend REST APIs and multi-platform social publishing engine for custom AI agents that automatically generate and schedule posts and videos.",
      role: "Backend Developer",
      highlights: [
        "Implemented REST APIs to manage AI agent configuration, workflows, and campaign execution.",
        "Integrated multi-platform social media APIs for automated publishing across Instagram, YouTube, and more.",
        "Engineered backend workflows for custom AI agents trained on user data to auto-generate and schedule posts and videos."
      ],
      tech: ["PHP (CodeIgniter)", "MySQL", "REST APIs", "React.js", "Social APIs"],
      previewType: "agents-flow",
      previewCaption: "API-driven workflow connecting custom AI agents with automated multi-platform publishing"
    },
    {
      id: "gram-genie",
      title: "GramGenie",
      organization: "Instagram Business Automation",
      category: "Node.js",
      categories: ["Node.js", "AI & Automation"],
      accent: "emerald",
      summary:
        "Scalable Node.js backend architecture for Instagram Business automation featuring webhook-driven real-time auto-replies, post scheduling, and engagement flows.",
      role: "Backend Developer",
      highlights: [
        "Built scalable Node.js backend architecture for Instagram Business automation workflows.",
        "Implemented webhook-driven real-time triggers for keyword-based auto-replies and interaction handling.",
        "Automated post creation, scheduling, and end-to-end account engagement processes."
      ],
      tech: ["Node.js", "PostgreSQL", "REST APIs", "Webhooks", "React (TypeScript)"],
      previewType: "webhook-flow",
      previewCaption: "Real-time webhook pipeline powering instant keyword-based replies and scheduling"
    },
    {
      id: "cloud-infra",
      title: "Cloud, DevOps & Media Automation",
      organization: "Production Infrastructure",
      category: "Cloud & DevOps",
      categories: ["Cloud & DevOps"],
      accent: "violet",
      summary:
        "Production hosting, serverless background jobs, automated custom-domain deployment via cPanel API, and dynamic video rendering powered by Remotion.",
      role: "Backend & DevOps",
      highlights: [
        "Deployed and managed production applications on AWS EC2 and cPanel-based servers.",
        "Implemented serverless workflows using AWS Lambda for background processing.",
        "Automated domain provisioning and hosting configuration using cPanel and cPanel API — enabling users to connect custom domains and auto-deploy apps.",
        "Integrated Remotion for dynamic video rendering and automated media generation workflows."
      ],
      tech: ["AWS EC2", "AWS Lambda", "cPanel API", "Docker", "Remotion", "Nginx"],
      previewType: "infra-stack",
      previewCaption: "Production infrastructure automating deployments, background processing, and video rendering"
    }
  ],

  /**
   * Technical Skills — projectIds links each skill directly to related projects
   */
  skillGroups: [
    {
      id: "backend",
      label: "Backend & Frameworks",
      skills: [
        { name: "Node.js", level: 90, group: "backend", projectIds: ["viblo-ai", "gram-genie"] },
        { name: "PHP", level: 88, group: "backend", projectIds: ["buzz-agents-ai"] },
        { name: "Express.js", level: 86, group: "backend", projectIds: ["viblo-ai", "gram-genie"] },
        { name: "CodeIgniter", level: 85, group: "backend", projectIds: ["buzz-agents-ai"] },
        { name: "Laravel", level: 78, group: "backend", projectIds: [] },
        { name: "REST APIs", level: 92, group: "backend", projectIds: ["viblo-ai", "buzz-agents-ai", "gram-genie"] },
        { name: "Webhooks", level: 84, group: "backend", projectIds: ["gram-genie"] }
      ]
    },
    {
      id: "databases",
      label: "Databases & Caching",
      skills: [
        { name: "MySQL", level: 92, group: "databases", projectIds: ["viblo-ai", "buzz-agents-ai"] },
        { name: "PostgreSQL", level: 82, group: "databases", projectIds: ["gram-genie"] },
        { name: "MongoDB", level: 76, group: "databases", projectIds: [] },
        { name: "Redis", level: 78, group: "databases", projectIds: [] }
      ]
    },
    {
      id: "devops",
      label: "Cloud & DevOps",
      skills: [
        { name: "AWS (EC2, Lambda)", level: 82, group: "devops", projectIds: ["cloud-infra"] },
        { name: "GCP", level: 72, group: "devops", projectIds: ["cloud-infra"] },
        { name: "cPanel & cPanel API", level: 90, group: "devops", projectIds: ["cloud-infra"] },
        { name: "Docker", level: 78, group: "devops", projectIds: ["cloud-infra"] },
        { name: "Apache", level: 80, group: "devops", projectIds: ["cloud-infra"] },
        { name: "Nginx", level: 78, group: "devops", projectIds: ["cloud-infra"] }
      ]
    },
    {
      id: "languages",
      label: "Languages & Tools",
      skills: [
        { name: "JavaScript", level: 88, group: "languages", projectIds: ["viblo-ai", "gram-genie"] },
        { name: "HTML5", level: 85, group: "languages", projectIds: ["buzz-agents-ai"] },
        { name: "CSS3", level: 82, group: "languages", projectIds: ["buzz-agents-ai"] },
        { name: "Git", level: 88, group: "languages", projectIds: ["viblo-ai", "buzz-agents-ai", "gram-genie"] },
        { name: "Postman", level: 90, group: "languages", projectIds: ["viblo-ai", "buzz-agents-ai", "gram-genie"] },
        { name: "Remotion", level: 80, group: "languages", projectIds: ["cloud-infra", "viblo-ai"] }
      ]
    }
  ]
};
