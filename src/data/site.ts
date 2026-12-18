// All the words and links on the site live here.
// To update the portfolio later, edit this file. The components only handle layout.

export const profile = {
  name: "A.K.M Fazlul Hoque",
  shortName: "Fazlul Hoque",
  initials: "FH",
  location: "Dhaka, Bangladesh",
  email: "akmfozlolhoq@gmail.com",
  phone: { label: "+88 01758 600731", href: "tel:+8801758600731" },
  links: {
    linkedin: "https://www.linkedin.com/in/fozlol/",
    github: "https://github.com/A-K-M-Fozlol-Hoq",
    facebook: "https://www.facebook.com/fazlul.hoque.me/",
  },
};

export const facts = [
  { value: "3", label: "companies I lead today" },
  { value: "7", label: "SaaS products built and shipped" },
  { value: "2021", label: "writing production code since" },
  { value: "Dhaka", label: "based in Bangladesh, working remotely" },
];

export type VentureId = "edusprinta" | "prooflet" | "dmwing";

export const ventures: {
  id: VentureId;
  name: string;
  role: string;
  since: string;
  domain: string;
  url: string;
  summary: string;
  myRole: string;
  highlights: string[];
}[] = [
  {
    id: "edusprinta",
    name: "Edusprinta",
    role: "Founder & CEO",
    since: "Mar 2026",
    domain: "edusprinta.com",
    url: "https://edusprinta.com",
    summary:
      "An AI study app that turns a topic and a deadline into a day-by-day learning plan, with short lessons, daily quizzes and an AI tutor.",
    myRole:
      "Solo founder. I design, build and run the product end to end, including its AI features.",
    highlights: [
      "Plans sized to your deadline, up to 60 days",
      "Lessons written for your level",
      "A short quiz every day, with streaks",
      "Runs on your own OpenAI key if you prefer",
    ],
  },
  {
    id: "prooflet",
    name: "Prooflet",
    role: "CEO",
    since: "Sep 2026",
    domain: "prooflet.io",
    url: "https://prooflet.io",
    summary:
      "Testimonial software that helps businesses collect, manage and showcase video and text reviews.",
    myRole:
      "I lead the company and build the product as its programmer, planning features around what customers ask for.",
    highlights: [
      "Guided video testimonials, no script needed",
      "Imports reviews from 30+ platforms",
      "Fast embeddable widgets for any website",
      "One-time pricing instead of a subscription",
    ],
  },
  {
    id: "dmwing",
    name: "DMWing",
    role: "Co-founder & CEO",
    since: "Nov 2026",
    domain: "dmwing.com",
    url: "https://dmwing.com",
    summary:
      "Instagram and Facebook DM automation that turns comments and messages into leads and customers.",
    myRole:
      "I co-lead the company and work on product planning, development and growth.",
    highlights: [
      "Replies by DM the moment someone comments",
      "Story reply and keyword automations",
      "Captures emails inside the conversation",
      "Built on Meta's official API",
    ],
  },
];

export const earlierWork: {
  name: string;
  description: string;
  url: string;
  domain: string;
  discontinued?: boolean;
}[] = [
  {
    name: "FeedBoss",
    description:
      "An AI-powered LinkedIn content and growth platform that helps creators, founders and marketing teams write, design and schedule posts.",
    url: "https://feedboss.ai",
    domain: "feedboss.ai",
  },
  {
    name: "BizReply",
    description:
      "A social media monitoring tool that finds relevant posts by keyword and helps brands reply with AI.",
    url: "https://bizreply.co",
    domain: "bizreply.co",
  },
  {
    name: "MailToon",
    description:
      "A personalized video outreach tool for cold email and LinkedIn messages.",
    url: "https://mailtoon.io",
    domain: "mailtoon.io",
    discontinued: true,
  },
  {
    name: "Tweetsy",
    description:
      "A platform that helps people grow their Twitter audience with content ideas, scheduling and analytics.",
    url: "https://tweetsy.io",
    domain: "tweetsy.io",
    discontinued: true,
  },
];

export const experience: {
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  current?: boolean;
  summary?: string;
  points: string[];
}[] = [
  {
    company: "DMWing",
    role: "Co-founder & CEO",
    type: "Full-time",
    period: "Nov 2026 – Present",
    location: "United States · Remote",
    current: true,
    summary:
      "DMWing automates Instagram and Facebook DMs, helping businesses turn comments and messages into leads and customers.",
    points: [
      "Co-lead the company as co-founder and CEO",
      "Work on product planning and development",
      "Drive growth and customer feedback",
    ],
  },
  {
    company: "Prooflet",
    role: "Chief Executive Officer",
    type: "Contract",
    period: "Sep 2026 – Present",
    location: "Dhaka, Bangladesh · Remote",
    current: true,
    summary:
      "Prooflet is testimonial software that helps businesses collect, manage and showcase video and text reviews.",
    points: [
      "Lead the company as CEO",
      "Develop and maintain the product as its programmer",
      "Plan new features based on customer needs",
    ],
  },
  {
    company: "Edusprinta",
    role: "Founder & CEO",
    type: "Full-time",
    period: "Mar 2026 – Present",
    location: "Dhaka, Bangladesh · Remote",
    current: true,
    summary:
      "Edusprinta is an AI study app that turns a topic and deadline into a day-by-day learning plan with short lessons and daily quizzes.",
    points: [
      "Build and run the product end to end as a solo founder",
      "Design and develop the platform, including its AI-powered features",
      "Decide the product roadmap and priorities",
      "Gather user feedback and turn it into improvements",
    ],
  },
  {
    company: "Tweetsy (later Topslice)",
    role: "Software Engineer",
    type: "Full-time",
    period: "Nov 2022 – Dec 2025",
    location: "Dhaka, Bangladesh",
    summary:
      "Joined when the company was Tweetsy and stayed as it grew into Topslice, a holding company that builds and runs its own products.",
    points: [
      "Worked on FeedBoss, an AI-powered LinkedIn content and growth platform",
      "Worked on BizReply, a social media monitoring tool that replies with AI",
      "Worked on MailToon, a personalized video outreach tool",
      "Built lead finding and social media automation tools for Twitter, Instagram, Reddit and more",
      "Managed the development lifecycle from planning and testing to bug fixing, working closely with clients and cross-functional teams",
    ],
  },
  {
    company: "Tweetsy",
    role: "Software Engineer Intern",
    type: "Internship",
    period: "Aug 2022 – Oct 2022",
    location: "Dhaka, Bangladesh",
    points: [
      "Rebuilt the backend from scratch with a clean, reusable architecture",
      "Added new features across two projects at the same time",
      "Gained hands-on experience with cron jobs and project architecture",
    ],
  },
  {
    company: "Omnihouse UK",
    role: "Full-stack Developer",
    type: "Internship",
    period: "Sep 2021 – Feb 2022",
    location: "London, United Kingdom",
    summary:
      "A UK property platform that makes renting more transparent, fair and organised for landlords and tenants.",
    points: [
      "Joined as a front-end developer and was later selected to work as a full-stack developer",
      "Built serverless backend features for the platform",
      "Worked independently and with the team on task analysis and process evaluation",
    ],
  },
];

export const stack = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Redux", "Material UI"],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "MongoDB & Mongoose",
      "REST APIs",
      "Socket.IO",
      "Python",
      "MySQL",
      "GraphQL",
    ],
  },
  {
    title: "Infrastructure",
    items: [
      "VPS deployment",
      "Linux server setup",
      "Docker",
      "Cloud file storage",
      "Git & GitHub",
      "Firebase",
      "Vercel & Netlify",
    ],
  },
  {
    title: "Product & AI",
    items: [
      "AI and LLM integration",
      "Social platform APIs",
      "Cron jobs & automation",
      "System design",
      "Product planning",
    ],
  },
];
