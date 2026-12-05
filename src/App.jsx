

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Laptop,
  Lightbulb,
  Sparkles,
  X,
  Check,
  Code2,
  PanelsTopLeft,
  Boxes,
  Database,
  BrainCircuit,
  Monitor,
  BriefcaseBusiness,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  QrCode,
  ExternalLink,
} from "lucide-react"

const journeys = {
  skills: {
    label: "I want to learn new skills",
    question: "What would you love to learn?",
    options: [
      "Web development",
      "Programming",
      "AI & technology",
      "Computer fundamentals",
      "I'm not sure yet",
    ],
    ending: "Every great skill begins with a first step.",
    action: "Explore learning paths",
  },
  career: {
    label: "I need career direction",
    question: "What are you looking for?",
    options: [
      "Choose the right career",
      "Prepare for interviews",
      "Build my resume & portfolio",
      "Find real opportunities",
      "I'm feeling lost",
    ],
    ending: "You don't need to have everything figured out today.",
    action: "Explore career guidance",
  },
  restart: {
    label: "I want to start again",
    question: "Where would you like to begin?",
    options: [
      "Build confidence",
      "Learn from the beginning",
      "Become job-ready",
      "Find a new direction",
      "Take one small step",
    ],
    ending: "Your starting point does not define your destination.",
    action: "Find my starting point",
  },
}

const stages = [
  "I'm a student",
  "I've graduated",
  "I'm working",
  "I'm exploring my options",
]

const interestGuidance = {
  "Web development": "Start by building a small website, then turn it into a project you can show others.",
  "Programming": "Choose one language and strengthen your fundamentals through small, consistent coding exercises.",
  "AI & technology": "Begin with the foundations, then explore AI tools and build a practical mini-project.",
  "Computer fundamentals": "Build confidence with everyday computer skills first, then move into the tools your goals require.",
  "I'm not sure yet": "Try a few beginner-friendly activities and notice what makes you curious. You don't need to choose everything today.",
  "Choose the right career": "Compare roles by the skills they require, the work they involve, and what genuinely interests you.",
  "Prepare for interviews": "Practise explaining your projects, answering common questions, and solving problems aloud.",
  "Build my resume & portfolio": "Collect your skills and projects into a clear resume and a portfolio that shows what you can do.",
  "Find real opportunities": "Prepare a focused profile and begin looking for relevant internships, entry-level roles, and opportunities to practise.",
  "I'm feeling lost": "Let's narrow things down to one manageable question and explore your options without pressure.",
  "Build confidence": "Build confidence through small wins: finish one task, understand it, and keep a record of your progress.",
  "Learn from the beginning": "Start with the basics, move at a steady pace, and practise each concept before adding the next.",
  "Become job-ready": "Work toward job readiness with practical skills, projects, communication practice, and interview preparation.",
  "Find a new direction": "Explore a few paths, learn what each involves, and choose one small experiment before making a big decision.",
  "Take one small step": "Keep the first step deliberately small: set one goal and spend a little time moving it forward.",
};

const stageGuidance = {
  "I'm a student": "As a student, you can use your time to explore, practise, and build projects alongside your studies.",
  "I've graduated": "As a graduate, focus on showing your skills clearly through projects, a portfolio, and targeted preparation.",
  "I'm working": "Since you're working, choose a realistic learning routine that fits your schedule and builds on your existing experience.",
  "I'm exploring my options": "While you're exploring, give yourself room to test different interests before committing to a path.",
};

function buildSurveyResponse(goal, interest, stage) {
  const goalOpeners = {
    skills: "You want to grow your skills",
    career: "You're looking for career direction",
    restart: "You want a fresh starting point",
  };

  const titles = {
    skills: "Let's build your next skill.",
    career: "Let's find your direction.",
    restart: "A new beginning can start small.",
  };

  return {
    title: titles[goal] || "Your next step starts here.",
    message: `${goalOpeners[goal] || "You're ready to take a step forward"}, and you chose ${interest.toLowerCase()}. ${interestGuidance[interest] || "We'll help you explore this interest with practical steps."} ${stageGuidance[stage] || "We'll start from where you are today."}`,
    focus: interest,
    stage,
  };
}

const roomObjects = {
  laptop: {
    eyebrow: "THE SKILL STATION",
    title: "Build something real.",
    description:
      "Learn technology through practical projects, guided practice, and the confidence to create things of your own.",
    details: ["Programming", "Web development", "AI & technology"],
    color: "#f97316",
    icon: Laptop,
  },
  book: {
    eyebrow: "THE BEGINNING",
    title: "Start wherever you are.",
    description:
      "No experience? No problem. Everyone deserves a patient, supportive place to learn from the very beginning.",
    details: ["Computer basics", "Programming fundamentals", "Beginner learning"],
    color: "#e879f9",
    icon: BookOpen,
  },
  compass: {
    eyebrow: "THE CAREER COMPASS",
    title: "Find your direction.",
    description:
      "You don't have to figure out your entire future alone. Let's work through your options and take the next practical step.",
    details: ["Career guidance", "Resume & portfolio", "Interview readiness"],
    color: "#22d3ee",
    icon: Compass,
  },
  door: {
    eyebrow: "WHAT COMES NEXT",
    title: "Your future is still yours.",
    description:
      "Wherever you're starting from, there's room to grow. Let's discover what your next chapter could look like.",
    details: ["Discover your goals", "Find a learning path", "Take your first step"],
    color: "#fb923c",
    icon: ArrowUpRight,
  },
}

const learningWorlds = [
  {
    id: "programming",
    number: "01",
    name: "Learn to Code",
    category: "Programming for beginners",
    statement: "Understand the basics and start writing your own programs.",
    description: "Start with the basics of programming. Learn how to think through a problem, write code and build confidence one step at a time.",
    courses: ["C", "C++", "Python", "Java", "Programming Logic"],
    outcomes: ["Understand programming basics", "Practise solving simple problems", "Write your own small programs"],
    accent: "#236B45",
    card: "#DDF4E5",
    ink: "#153D2A",
    symbol: "</>",
    icon: Code2,
    visual: "code",
    image: "/learn-to-code.png",
  },
  {
    id: "websites",
    number: "02",
    name: "Build Websites",
    category: "Website development",
    statement: "Create websites that look good and work well.",
    description: "Learn how websites are made, starting with simple web pages and moving towards interactive websites.",
    courses: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    outcomes: ["Create your own web pages", "Make websites work on mobile", "Build interactive website projects"],
    accent: "#B94D2B",
    card: "#FFE2D6",
    ink: "#542417",
    symbol: "</>",
    icon: PanelsTopLeft,
    visual: "web",
    image: "/build-websites.png",
  },
  {
    id: "apps",
    number: "03",
    name: "Build Full-Stack Apps",
    category: "Frontend and backend",
    statement: "Learn how the different parts of an app work together.",
    description: "Connect the part users see with the server and database behind it. Build complete applications through guided projects.",
    courses: ["Node.js", "Express.js", "MERN Stack", "PERN Stack", "REST APIs"],
    outcomes: ["Understand frontend and backend", "Create APIs and connect databases", "Build complete application projects"],
    accent: "#6842A6",
    card: "#EDE2FF",
    ink: "#342052",
    symbol: "{ }",
    icon: Boxes,
    visual: "apps",
    image: "/full-stack-apps.png",
  },
  {
    id: "data",
    number: "04",
    name: "Work with Data",
    category: "Databases and SQL",
    statement: "Learn how apps save, organise and find information.",
    description: "Understand how information is stored and managed. Practise working with databases used in real applications.",
    courses: ["DBMS", "SQL", "MongoDB", "Data Modelling"],
    outcomes: ["Understand tables and databases", "Write basic SQL queries", "Store and retrieve application data"],
    accent: "#285D9B",
    card: "#DDEEFF",
    ink: "#183653",
    symbol: "01",
    icon: Database,
    visual: "data",
    image: "/work-with-data.png",
  },
  {
    id: "ai",
    number: "05",
    name: "Explore AI Tools",
    category: "AI for everyday use",
    statement: "Discover how AI can help with learning and work.",
    description: "Get familiar with artificial intelligence, learn to write useful prompts and try practical AI tools responsibly.",
    courses: ["AI Fundamentals", "Prompt Engineering", "AI Tools", "Practical AI Workflows"],
    outcomes: ["Understand AI in simple terms", "Write better prompts", "Use AI tools for practical tasks"],
    accent: "#9A5A00",
    card: "#FFF0C9",
    ink: "#563500",
    symbol: "✳",
    icon: BrainCircuit,
    visual: "ai",
    image: "/explore-ai-tools.png",
  },
  {
    id: "computer",
    number: "06",
    name: "Computer & Office Skills",
    category: "Everyday computer skills",
    statement: "Become comfortable using a computer for study and work.",
    description: "Build useful digital skills from the ground up, including everyday computer use and common office applications.",
    courses: ["Computer Basics", "Microsoft Word", "Excel", "PowerPoint", "Typing"],
    outcomes: ["Use a computer with confidence", "Create documents and spreadsheets", "Prepare presentations and improve typing"],
    accent: "#167B7A",
    card: "#D8F3EF",
    ink: "#124644",
    symbol: "⌘",
    icon: Monitor,
    visual: "computer",
    image: "/computer-office-skills.png",
  },
  {
    id: "career",
    number: "07",
    name: "Get Career Ready",
    category: "Career preparation",
    statement: "Present your skills and prepare for your next opportunity.",
    description: "Get practical help presenting your skills, showcasing your projects and preparing for interviews.",
    courses: ["Git & GitHub", "Resume Building", "Portfolio", "LinkedIn", "Interview Preparation"],
    outcomes: ["Create a clear resume", "Show your projects and skills", "Practise interview conversations"],
    accent: "#A13C69",
    card: "#F9DFEB",
    ink: "#4E1E35",
    symbol: "↗",
    icon: BriefcaseBusiness,
    visual: "career",
    image: "/get-career-ready.png",
  },
];





function SectionLabel({ children }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
      {children}
    </p>
  )
}



// =====================================================
// CONTACT SETUP
// Add real public details here when they are ready.
// The Google Form URL powers both the enquiry button and QR code.
// WhatsApp: country code + number, digits only. The link includes a pre-filled greeting.
// Instagram accepts @handle, handle, instagram.com/handle, or a full profile URL.
// LinkedIn and YouTube should be full profile/channel URLs.
// Contact cards show clean labels and descriptions; destination details stay hidden.
// =====================================================
const ELEVATE_CONTACT = {
  formUrl: "https://forms.gle/hXRuJbP8i62cdohX8",
  whatsapp: "917892842119",
  phone: "+917892842119",
  email: "elevatetechcenter@gmail.com",
  linkedin: "https://www.linkedin.com/in/elevate-tech-center",
  instagram: "https://www.instagram.com/elevate_tech_center/",
  youtube: "https://www.youtube.com/@Elevate_Tech_Center",
  address: "Tumakuru, Karnataka",
};

function getInstagramUrl(value) {
  if (typeof value !== "string") return "";

  const cleaned = value.trim();
  if (!cleaned) return "";

  // Accept @handle, handle, instagram.com/handle, or a full profile URL.
  let handle = cleaned.replace(/^@/, "");

  if (/^(https?:\/\/)?(www\.)?instagram\.com\//i.test(handle)) {
    const withProtocol = /^https?:\/\//i.test(handle)
      ? handle
      : `https://${handle}`;

    try {
      const parsed = new URL(withProtocol);
      if (!/(^|\.)instagram\.com$/i.test(parsed.hostname)) return "";
      handle = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } catch {
      return "";
    }
  }

  // Instagram usernames contain letters, numbers, periods and underscores.
  handle = handle.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
  if (!/^[A-Za-z0-9._]{1,30}$/.test(handle)) return "";

  return `https://www.instagram.com/${handle}/`;
}

function FounderSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [showBelief, setShowBelief] = useState(false);

  const journey = [
    {
      number: "01",
      title: "THE LEARNER",
      heading: "Curiosity started it all.",
      description:
        "From BCA to MCA, competitive examinations and exploring different corners of technology. Every experience gave me another reason to keep learning.",
      detail: "BCA · MCA, Jain University · PGCET Rank 127",
    },
    {
      number: "02",
      title: "THE BUILDER",
      heading: "Turning ideas into something real.",
      description:
        "I enjoy taking an idea from a blank screen to a working product. Designing, developing, connecting databases, integrating APIs and deploying complete applications.",
      detail: "MERN · PERN · Full-stack development · AI",
    },
    {
      number: "03",
      title: "THE EDUCATOR",
      heading: "Teaching gave learning a new meaning.",
      description:
        "Guiding beginners, simplifying difficult concepts and watching students grow in confidence changed the way I looked at education.",
      detail: "200+ learners guided · Technical training",
    },
    {
      number: "04",
      title: "THE FOUNDER",
      heading: "That's how Elevate came to life.",
      description:
        "I wanted to create a place where beginners could learn without fear, receive individual attention and discover what they're capable of.",
      detail: "A place for every beginning.",
    },
  ];

  const achievements = [
    { label: "200+ Learners", detail: "Guided and mentored", position: "left-0 top-[12%]", accent: true },
    { label: "Harvard", detail: "Online courses", position: "right-0 top-[7%]" },
    { label: "App Brewery", detail: "London · Full-stack", position: "left-[-2%] top-[34%]" },
    { label: "Drexel University", detail: "International project contribution", position: "right-[-2%] top-[31%]" },
    { label: "RVCE", detail: "Academic experience", position: "left-0 bottom-[29%]" },
    { label: "Udemy", detail: "Professional courses", position: "right-0 bottom-[28%]" },
    { label: "3 Companies", detail: "Opportunities secured independently", position: "left-[-2%] bottom-[7%]", accent: true },
    { label: "End-to-end Projects", detail: "From idea to deployment", position: "right-[-2%] bottom-[7%]" },
    { label: "Jain University", detail: "Master of Computer Applications", position: "left-[8%] top-[-1%]" },
    { label: "AI Practitioner", detail: "AI tools and prompt engineering", position: "right-[8%] bottom-[-1%]" },
  ];

  return (
    <section
      id="founder"
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#10100f] px-5 py-16 text-white sm:px-8 md:px-12 md:py-20"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-orange-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[320px] w-[320px] rounded-full bg-orange-500/[0.035] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-orange-500" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-400">
              The person behind Elevate
            </p>
          </div>
          <span className="text-[10px] tracking-[0.18em] text-white/30">
            OUR STORY · 001
          </span>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr] md:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
              A belief that became a purpose.
            </p>

            <h2 className="text-5xl font-black leading-[0.94] tracking-[-0.065em] sm:text-6xl md:text-[4.1rem]">
              EVERYONE
              <br />
              NEEDS SOMEONE
              <br />
              WHO <span className="text-orange-500">BELIEVES.</span>
            </h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-7 h-[3px] bg-orange-500"
            />

            <p className="mt-7 max-w-lg text-sm leading-7 text-white/60 sm:text-[15px]">
              I'm Sameer. Learning, building and teaching have shaped my
              journey in technology. Along the way, I've seen how the right
              guidance can help someone discover a potential they never
              knew they had.
            </p>

            <p className="mt-5 max-w-md text-base font-medium leading-7 text-white/85 sm:text-lg">
              I started Elevate to make that kind of guidance more accessible.
              <span className="text-orange-400">
                {" "}A place where every beginning matters.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href="https://github.com/sameer-khan-a"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white/75 transition duration-300 hover:border-orange-400 hover:text-orange-300"
              >
                GitHub <ExternalLink size={12} />
              </a>
              <a
                href="https://www.linkedin.com/in/sameer-khan-a-/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white/75 transition duration-300 hover:border-orange-400 hover:text-orange-300"
              >
                LinkedIn <ExternalLink size={12} />
              </a>
              <a
                href="https://portfolio-nine-plum-h6mquks08j.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white/75 transition duration-300 hover:border-orange-400 hover:text-orange-300"
              >
                Portfolio <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

          {/* Portrait and floating credentials */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[460px] px-2 py-10 sm:px-6 md:min-h-[590px] md:px-0 md:py-12"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.09] blur-[85px]" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-orange-500/20 md:block"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-orange-400 shadow-[0_0_14px_#f97316]" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-1/2 hidden aspect-square w-[132%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] md:block"
            />

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 mx-auto w-[72%] max-w-[290px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#242321] shadow-2xl">
                <img
                  src="/pro_sam.jpeg"
                  alt="Sameer Khan, founder of Elevate Tech Center"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                    Founder · Educator · Developer
                  </p>
                  <h3 className="mt-1 text-3xl font-black tracking-tight">
                    Sameer Khan<span className="text-orange-500">.</span>
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Desktop constellation */}
            <div className="absolute inset-0 hidden md:block">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.75, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: 0.12 + index * 0.08,
                    type: "spring",
                    stiffness: 120,
                  }}
                  animate={{ y: [0, index % 2 === 0 ? -4 : 4, 0] }}
                  whileHover={{ scale: 1.06, zIndex: 40 }}
                  className={`absolute ${item.position} z-20 max-w-[145px] cursor-default rounded-xl border px-3 py-2.5 shadow-lg backdrop-blur-xl transition-colors duration-300 ${
                    item.accent
                      ? "border-orange-400/35 bg-[#21180f]/95"
                      : "border-white/10 bg-[#1a1a18]/95 hover:border-orange-400/40"
                  }`}
                >
                  <p className={`text-[10px] font-bold leading-4 ${
                    item.accent ? "text-orange-300" : "text-white/90"
                  }`}>
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-4 text-white/45">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Mobile achievement layout */}
            <div className="relative z-20 mt-7 grid grid-cols-2 gap-2 md:hidden">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`rounded-lg border px-3 py-2.5 ${
                    item.accent
                      ? "border-orange-400/30 bg-orange-500/[0.07]"
                      : "border-white/10 bg-white/[0.025]"
                  }`}
                >
                  <p className={`text-[10px] font-bold ${
                    item.accent ? "text-orange-300" : "text-white/85"
                  }`}>
                    {item.label}
                  </p>
                  <p className="mt-1 text-[9px] leading-4 text-white/40">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Interactive journey */}
        <div className="mt-20 border-t border-white/10 pt-10 md:mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-400">
                A journey of its own
              </p>
              <h3 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Every step led here.
              </h3>
            </div>
            <p className="text-xs text-white/35">Explore the chapters</p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {journey.map((stage, index) => (
              <button
                key={stage.number}
                onClick={() => setActiveStage(index)}
                aria-pressed={activeStage === index}
                className={`border p-4 text-left transition-all duration-300 ${
                  activeStage === index
                    ? "border-orange-500/60 bg-orange-500/[0.07]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <span className={`text-xs font-bold ${
                  activeStage === index ? "text-orange-400" : "text-white/30"
                }`}>
                  {stage.number}
                </span>
                <p className="mt-4 text-[10px] font-bold tracking-[0.12em]">
                  {stage.title}
                </p>
                <motion.div
                  initial={false}
                  animate={{ width: activeStage === index ? "100%" : "0%" }}
                  className="mt-3 h-[2px] bg-orange-500"
                />
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[165px] border-l-2 border-orange-500 pl-5 sm:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                  {journey[activeStage].title}
                </p>
                <h4 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                  {journey[activeStage].heading}
                </h4>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
                  {journey[activeStage].description}
                </p>
                <p className="mt-3 text-[10px] font-medium tracking-wide text-white/35">
                  {journey[activeStage].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Founder philosophy */}
        <div className="mt-16 border-y border-white/10 py-7 md:mt-20">
          <button
            onClick={() => setShowBelief(!showBelief)}
            className="flex w-full items-center justify-between gap-5 text-left"
            aria-expanded={showBelief}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-400">
                What matters most
              </p>
              <p className="mt-2 text-lg font-bold sm:text-xl">
                What does success look like to me?
              </p>
            </div>
            <motion.span
              animate={{ rotate: showBelief ? 45 : 0 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl text-orange-400"
            >
              +
            </motion.span>
          </button>

          <AnimatePresence>
            {showBelief && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <p className="max-w-3xl pt-5 text-base leading-8 text-white/60 sm:text-lg">
                  When students discover their potential, believe in
                  themselves and achieve things they once thought were
                  beyond them. I want them to go further than I ever did.
                  That's success to me.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="py-16 text-center md:py-20"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35">
            Bigger than one person. Bigger than one beginning.
          </p>
          <h3 className="mt-5 text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl md:text-7xl">
            OUR GREATEST
            <br />
            ACHIEVEMENT?
            <br />
            <span className="text-orange-500">
              SEEING THEM GO FURTHER.
            </span>
          </h3>
          <p className="mt-7 text-[10px] font-semibold tracking-[0.22em] text-white/45">
            NO DREAM SHOULD BE LEFT BEHIND.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  const hasForm = Boolean(ELEVATE_CONTACT.formUrl);
  const whatsappMessage =
    "Hi! I'm interested in Elevate Tech Center. I'd like to know more about your courses and learning opportunities.";
  const qrUrl = hasForm
    ? `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${encodeURIComponent(ELEVATE_CONTACT.formUrl)}`
    : "";

  const contactItems = [
    {
      label: "WhatsApp",
      eyebrow: "QUICK CHAT",
      description: "Ask us about courses and learning paths.",
      href: ELEVATE_CONTACT.whatsapp
        ? `https://wa.me/${ELEVATE_CONTACT.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappMessage)}`
        : "",
      icon: MessageCircle,
      external: true,
    },
    {
      label: "Call us",
      eyebrow: "LET'S TALK",
      description: "Speak with us directly and get started.",
      href: ELEVATE_CONTACT.phone
        ? `tel:${ELEVATE_CONTACT.phone.replace(/[^+0-9]/g, "")}`
        : "",
      icon: Phone,
    },
    {
      label: "Email",
      eyebrow: "SEND AN EMAIL",
      description: "For questions, collaborations and enquiries.",
      href: ELEVATE_CONTACT.email
        ? `mailto:${ELEVATE_CONTACT.email}?subject=${encodeURIComponent("Enquiry for Elevate Tech Center")}`
        : "",
      icon: Mail,
    },
    {
      label: "LinkedIn",
      eyebrow: "PROFESSIONAL NETWORK",
      description: "Connect with Elevate and get updates.",
      href: ELEVATE_CONTACT.linkedin,
      icon: ExternalLink,
      external: true,
    },
    {
      label: "Instagram",
      eyebrow: "FOLLOW ALONG",
      description: "See updates, work and what's happening.",
      href: getInstagramUrl(ELEVATE_CONTACT.instagram),
      icon: ExternalLink,
      external: true,
    },
    {
      label: "YouTube",
      eyebrow: "WATCH & LEARN",
      description: "Explore lessons, demos and learning videos.",
      href: ELEVATE_CONTACT.youtube,
      icon: ExternalLink,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#0c0c0b] px-5 py-20 text-white sm:px-8 md:px-12 md:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-orange-500/[0.055] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[380px] w-[380px] rounded-full bg-orange-500/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 grid gap-8 border-b border-white/[0.09] pb-10 md:grid-cols-[1fr_0.72fr] md:items-end md:gap-12"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-orange-500" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-400">
                The first step is a conversation
              </p>
            </div>
            <h2 className="max-w-3xl text-5xl font-black leading-[0.91] tracking-[-0.065em] sm:text-6xl md:text-7xl">
              LET'S MAKE
              <br />
              <span className="text-orange-500">THINGS</span> HAPPEN.
            </h2>
          </div>
          <div className="md:pb-1">
            <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base">
              A course you're curious about. A career question on your mind.
              Or simply not sure where to begin. Reach out in the way that
              feels easiest. We'll take it one step at a time.
            </p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.19em] text-white/30">
              No pressure. No judgement. Just a conversation.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Pick your channel
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-white/90">
                  Find us where you are.
                </h3>
              </div>
              <span className="hidden text-[10px] text-white/30 sm:block">
                06 ways to connect
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {contactItems.map((item, index) => {
                const Icon = item.icon;
                const ready = Boolean(item.href);

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.055 }}
                    className="min-w-0"
                  >
                    {ready ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        aria-label={`Open ${item.label}`}
                        className="group relative flex min-h-[154px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141412] p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/45 hover:bg-[#191815] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 focus-visible:outline-offset-2 sm:p-5"
                      >
                        <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-orange-500/[0.045] blur-2xl transition duration-500 group-hover:bg-orange-500/[0.12]" />
                        <div className="relative flex items-start justify-between gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/[0.08] text-orange-300 transition duration-300 group-hover:scale-105 group-hover:border-orange-400/45 group-hover:bg-orange-500/[0.14]">
                            <Icon size={18} strokeWidth={1.7} />
                          </span>
                          <ArrowUpRight
                            size={17}
                            className="mt-1 shrink-0 text-white/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-300"
                          />
                        </div>
                        <div className="relative mt-5">
                          <p className="text-[9px] font-semibold tracking-[0.19em] text-orange-300/70">
                            {item.eyebrow}
                          </p>
                          <h3 className="mt-1 text-base font-semibold tracking-tight text-white/90">
                            {item.label}
                          </h3>
                          <p className="mt-1.5 text-[11px] leading-5 text-white/40">
                            {item.description}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex min-h-[154px] cursor-default flex-col justify-between rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-4 opacity-55 sm:p-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white/50">
                          <Icon size={18} strokeWidth={1.7} />
                        </span>
                        <div className="mt-5">
                          <h3 className="text-base font-semibold text-white/75">
                            {item.label}
                          </h3>
                          <p className="mt-1.5 text-[11px] leading-5 text-white/35">
                            Not available yet
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {ELEVATE_CONTACT.address && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs leading-6 text-white/45">
                <MapPin size={16} className="mt-1 shrink-0 text-orange-400" />
                <span>{ELEVATE_CONTACT.address}</span>
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-orange-400/20 bg-[#151411] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.28)] sm:p-7">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-orange-500/[0.09] blur-[80px]" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-400">
                    Prefer a direct enquiry?
                  </p>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-white/35">
                    Start here
                  </span>
                </div>
                <h3 className="mt-5 max-w-sm text-3xl font-bold leading-[1.02] tracking-[-0.045em] sm:text-4xl">
                  YOUR NEXT
                  <br />
                  CHAPTER STARTS
                  <br />
                  <span className="text-orange-500">WITH A HELLO.</span>
                </h3>
                <p className="mt-4 max-w-sm text-xs leading-6 text-white/45">
                  Tell us what you're hoping to learn or where you need a
                  little direction. We'll help you find a practical next step.
                </p>

                <a
                  href={hasForm ? ELEVATE_CONTACT.formUrl : undefined}
                  target={hasForm ? "_blank" : undefined}
                  rel={hasForm ? "noopener noreferrer" : undefined}
                  aria-disabled={!hasForm}
                  className={`mt-7 flex items-center justify-between gap-4 rounded-xl px-5 py-4 text-sm font-semibold transition duration-300 ${
                    hasForm
                      ? "bg-orange-500 text-black hover:-translate-y-0.5 hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                      : "cursor-not-allowed border border-orange-500/25 bg-orange-500/[0.08] text-orange-200/65"
                  }`}
                >
                  <span>{hasForm ? "Open the enquiry form" : "Enquiry form coming soon"}</span>
                  <ArrowUpRight size={18} />
                </a>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/30">
                    Or scan to connect
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-black/20 p-4">
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                    {hasForm ? (
                      <img
                        src={qrUrl}
                        alt="Scan to open the Elevate Tech Center enquiry form"
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <QrCode size={48} strokeWidth={1.2} className="text-[#777]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white/85">
                      {hasForm ? "Scan. Fill. Connect." : "Your enquiry QR"}
                    </p>
                    <p className="mt-2 text-[11px] leading-5 text-white/40">
                      {hasForm
                        ? "Scan with your camera to open the enquiry form."
                        : "Add your Google Form link in ELEVATE_CONTACT to activate the form and QR code."}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-[10px] leading-5 text-white/30">
                  ELEVATE TECH CENTER <span className="px-1 text-orange-500">/</span> A PLACE FOR EVERY BEGINNING
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-lg font-bold tracking-tight">
              You deserve a great future<span className="text-orange-500">.</span>
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              A place for every beginning.
            </p>
          </div>
          <a
            href="#top"
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 transition hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [goal, setGoal] = useState("")
  const [interest, setInterest] = useState("")
  const [stage, setStage] = useState("")
  const [surveyStep, setSurveyStep] = useState(0)
  const [surveyComplete, setSurveyComplete] = useState(false)

  const [selectedRoomObject, setSelectedRoomObject] = useState(null)
  const [selectedWorld, setSelectedWorld] = useState(null)

  const journey = journeys[goal]
  const surveyResponse = surveyComplete ? buildSurveyResponse(goal, interest, stage) : null
  const activeRoomObject = selectedRoomObject
    ? roomObjects[selectedRoomObject]
    : null

  const ActiveRoomIcon = activeRoomObject?.icon

  const resetSurvey = () => {
    setGoal("")
    setInterest("")
    setStage("")
    setSurveyStep(0)
    setSurveyComplete(false)
  }

  const continueSurvey = () => {
    if (surveyStep === 0 && goal) {
      setSurveyStep(1)
    } else if (surveyStep === 1 && interest) {
      setSurveyStep(2)
    } else if (surveyStep === 2 && stage) {
      setSurveyComplete(true)
    }
  }

  const backSurvey = () => {
    if (surveyStep > 0) {
      setSurveyStep(surveyStep - 1)
    }
  }

  const scrollToSurvey = () => {
    document.getElementById("journey")?.scrollIntoView({
      behavior: "smooth",
    })
  }
const headline = "YOU DESERVE\nA GREAT\nFUTURE";
const [typedText, setTypedText] = useState("");

useEffect(() => {
  let index = 0;

  const startDelay = setTimeout(() => {
    const typing = setInterval(() => {
      index++;
      setTypedText(headline.slice(0, index));

      if (index >= headline.length) {
        clearInterval(typing);
      }
    }, 65);
  }, 500);

  return () => clearTimeout(startDelay);
}, []);
  return (
    <main className="scroll-smooth min-h-screen overflow-hidden bg-[#090909] text-white selection:bg-orange-500 selection:text-black">
      <style>{`
        .programs-section { background: #0b0b0b; color: #f7f5f2; }
        .programs-noise {
          opacity: .12;
          background-image: radial-gradient(rgba(255,255,255,.45) .55px, transparent .55px);
          background-size: 7px 7px;
          mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent);
        }
        .program-tile { background: #121212; border-color: rgba(255,255,255,.13); color: white; }
        .program-tile-active { border-color: var(--world-accent); box-shadow: inset 0 0 0 1px var(--world-accent), 0 0 32px color-mix(in srgb, var(--world-accent) 15%, transparent); }
        .program-tile-shade { background: linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.15) 35%, rgba(0,0,0,.92)); }
        .program-chip { border: 1px solid rgba(120,110,100,.3); background: rgba(120,110,100,.07); padding: 9px 12px; font-size: 11px; }
        .program-art { position:absolute; inset:0; overflow:hidden; display:flex; align-items:center; justify-content:center; opacity:.9; transition:transform .7s cubic-bezier(.2,.7,.2,1); }
        .program-tile:hover .program-art { transform:scale(1.055) rotate(-1deg); }
        .terminal-window { width:72%; max-width:390px; transform:rotate(-5deg) translateY(-8px); border:1px solid rgba(183,243,107,.5); background:rgba(5,12,5,.88); box-shadow:0 20px 70px rgba(0,0,0,.55),0 0 55px rgba(183,243,107,.13); }
        .terminal-top { display:flex; align-items:center; gap:6px; padding:10px 12px; border-bottom:1px solid rgba(183,243,107,.25); color:rgba(183,243,107,.6); font:9px monospace; }
        .terminal-top i { width:6px;height:6px;border-radius:50%;background:var(--world-accent);opacity:.8; }
        .terminal-top span { margin-left:auto; }
        .terminal-code { display:grid; grid-template-columns:22px 1fr; gap:8px 12px; padding:18px; color:#b7f36b; font:clamp(9px,1.4vw,13px) monospace; }
        .terminal-code b { opacity:.35;font-weight:400; }.terminal-code .indent { padding-left:20px;color:#e4ffc7; }.terminal-cursor { grid-column:2;width:8px;height:13px;background:var(--world-accent);animation:programBlink 1s steps(2,start) infinite; }
        .browser-stack { position:relative;width:75%;height:180px;transform:rotate(-7deg); }
        .browser-sheet { position:absolute;width:80%;height:145px;border:1px solid rgba(255,255,255,.35);background:#171717;box-shadow:0 25px 50px rgba(0,0,0,.4); }
        .browser-back { right:0;top:0;transform:rotate(11deg);background:linear-gradient(135deg,#402116,#151515); }
        .browser-back span { display:inline-block;width:22%;height:45px;margin:15px 2% 0;background:var(--world-accent);opacity:.6; }
        .browser-front { left:0;bottom:0; }
        .browser-bar { height:18px;border-bottom:1px solid #555;padding:6px; }.browser-bar i { display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--world-accent);margin-right:4px; }
        .browser-hero { margin:15px;width:55%;height:42px;background:linear-gradient(110deg,var(--world-accent),transparent); }
        .browser-lines { margin:0 15px;display:flex;gap:6px; }.browser-lines i { height:5px;width:25%;background:#777;opacity:.55; }
        .network-art { position:relative;width:240px;height:190px;transform:rotate(-15deg); }
        .network-art i { position:absolute;width:13px;height:13px;border:1px solid var(--world-accent);border-radius:50%;background:#161616;box-shadow:0 0 18px var(--world-accent); }
        .network-art i:nth-child(1){left:10%;top:48%}.network-art i:nth-child(2){left:32%;top:15%}.network-art i:nth-child(3){left:55%;top:42%}.network-art i:nth-child(4){right:7%;top:12%}.network-art i:nth-child(5){right:17%;bottom:7%}.network-art i:nth-child(6){left:28%;bottom:8%}.network-art i:nth-child(7){left:67%;bottom:38%}.network-art i:nth-child(8){left:48%;top:70%}
        .network-art span { position:absolute;height:1px;background:var(--world-accent);opacity:.5;transform-origin:left; }.network-art span:nth-last-child(3){left:15%;top:52%;width:95px;transform:rotate(-34deg)}.network-art span:nth-last-child(2){left:37%;top:23%;width:115px;transform:rotate(12deg)}.network-art span:nth-last-child(1){left:57%;top:48%;width:95px;transform:rotate(37deg)}
        .data-art { position:relative;width:230px;height:190px;transform:rotate(15deg); }
        .data-art i { position:absolute;width:75px;height:75px;border:1px solid rgba(154,184,255,.75);background:linear-gradient(135deg,rgba(154,184,255,.45),rgba(20,30,50,.1));box-shadow:inset 0 0 25px rgba(154,184,255,.25),0 15px 35px #000;transform:rotate(45deg) skew(-8deg,-8deg); }
        .data-art i:nth-child(1){left:8%;top:25%}.data-art i:nth-child(2){left:43%;top:2%;width:55px;height:55px}.data-art i:nth-child(3){right:0;top:38%;width:95px;height:95px}.data-art i:nth-child(4){left:34%;bottom:0;width:45px;height:45px}.data-art i:nth-child(5){left:43%;top:45%;width:30px;height:30px}
        .data-art span { position:absolute;color:#b7caff;font:10px monospace;opacity:.6; }.data-art span:nth-last-child(3){left:4%;top:4%}.data-art span:nth-last-child(2){right:2%;top:8%}.data-art span:nth-last-child(1){left:15%;bottom:0}
        .neural-art { position:relative;width:220px;height:190px;border:1px solid rgba(214,164,255,.2);border-radius:50%;transform:rotate(-20deg);box-shadow:0 0 70px rgba(214,164,255,.12),inset 0 0 55px rgba(214,164,255,.1); }
        .neural-art i { position:absolute;width:9px;height:9px;border-radius:50%;background:var(--world-accent);box-shadow:0 0 20px var(--world-accent); }.neural-art i:nth-child(1){left:15%;top:20%}.neural-art i:nth-child(2){left:45%;top:8%}.neural-art i:nth-child(3){right:13%;top:22%}.neural-art i:nth-child(4){right:4%;top:58%}.neural-art i:nth-child(5){right:27%;bottom:8%}.neural-art i:nth-child(6){left:30%;bottom:12%}.neural-art i:nth-child(7){left:4%;top:60%}.neural-art i:nth-child(8){left:48%;top:50%}
        .neural-art span { position:absolute;left:50%;top:50%;width:130px;height:1px;background:var(--world-accent);opacity:.4;transform-origin:left; }.neural-art span:nth-last-child(4){transform:rotate(20deg)}.neural-art span:nth-last-child(3){transform:rotate(90deg)}.neural-art span:nth-last-child(2){transform:rotate(160deg)}.neural-art span:nth-last-child(1){transform:rotate(230deg)}
        .grid-art { display:grid;grid-template-columns:repeat(4,42px);grid-template-rows:repeat(3,42px);gap:5px;transform:rotate(-9deg); }
        .grid-art i { border:1px solid rgba(255,209,102,.5);background:rgba(255,209,102,.13); }.grid-art i:nth-child(2),.grid-art i:nth-child(7){background:var(--world-accent); }.grid-art b { grid-column:2/5;grid-row:2/4;align-self:center;color:#fff;font-size:21px;line-height:.9;letter-spacing:-.08em; }
        .portal-art { position:relative;width:150px;height:200px;display:flex;align-items:center;justify-content:center; }
        .portal-art i { position:absolute;inset:0;border:1px solid var(--world-accent);border-radius:50% 50% 0 0;transform:perspective(300px) rotateY(-25deg);box-shadow:0 0 30px rgba(255,138,101,.13); }.portal-art i:nth-child(2){inset:12px 13px 0;opacity:.7}.portal-art span { position:absolute;bottom:0;width:65%;height:85%;background:linear-gradient(180deg,transparent,rgba(255,138,101,.3));filter:blur(12px); }.portal-art b { position:relative;color:#fff;font-size:19px;line-height:.9;letter-spacing:-.08em;text-align:center; }
        @keyframes programBlink { to { opacity:0; } }
        .programs-light { background:#f1eee9;color:#191817; }
        .programs-light .program-tile { background:#171717;color:#fff;border-color:rgba(25,24,23,.18); }
        .programs-light .program-detail { border-color:rgba(25,24,23,.18); }
        .programs-light .program-chip { border-color:rgba(25,24,23,.16);background:rgba(25,24,23,.035);color:#282421; }
        .programs-light .program-tile-active { border-color:var(--world-accent); }
        @media (prefers-reduced-motion: reduce) {
          .program-art,.program-tile { transition:none !important; }
          .terminal-cursor { animation:none; }
        }

        
        /* Program cards: one transform owner (CSS) to avoid Motion/CSS jitter. */
        .program-friendly-card {
          position: relative;
          isolation: isolate;
          transform: translate3d(0,0,0) scale(1);
          transform-origin: center center;
          backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
          background: var(--world-card);
          color: var(--world-ink);
          border-color: color-mix(in srgb, var(--world-accent) 28%, transparent);
          box-shadow: 0 10px 28px rgba(0,0,0,.09);
          transition: transform 520ms cubic-bezier(.2,.8,.2,1), box-shadow 520ms cubic-bezier(.2,.8,.2,1), border-color 320ms ease;
          will-change: auto;
        }
        .program-friendly-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 250px;
          height: 250px;
          right: -76px;
          top: -94px;
          border-radius: 50%;
          opacity: .34;
          pointer-events: none;
          background: radial-gradient(circle, color-mix(in srgb, var(--world-accent) 24%, transparent) 0 12%, transparent 13% 23%, color-mix(in srgb, var(--world-accent) 18%, transparent) 24% 26%, transparent 27% 41%, color-mix(in srgb, var(--world-accent) 12%, transparent) 42% 45%, transparent 46%);
          transform: translate3d(0,0,0) scale(.82) rotate(-12deg);
          transition: transform 760ms cubic-bezier(.2,.8,.2,1), opacity 500ms ease;
        }
        .program-friendly-card::after {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          background: radial-gradient(circle at 78% 24%, color-mix(in srgb, var(--world-accent) 24%, transparent), transparent 38%);
          transition: opacity 520ms ease;
        }
        .program-friendly-card:hover,
        .program-friendly-card:focus-visible {
          transform: translate3d(0,-8px,0) scale(1.012);
          border-color: var(--world-accent);
          box-shadow: 0 24px 52px color-mix(in srgb, var(--world-accent) 20%, transparent), 0 8px 22px rgba(0,0,0,.10);
        }
        .program-friendly-card-active { border-color: var(--world-accent); box-shadow: 0 14px 38px color-mix(in srgb, var(--world-accent) 14%, transparent), 0 8px 24px rgba(0,0,0,.08); }
        .program-friendly-card:focus-visible { outline: 3px solid var(--world-accent); outline-offset: 4px; }
        .program-friendly-card:hover::before,
        .program-friendly-card:focus-visible::before { transform: translate3d(-5px,7px,0) scale(1.08) rotate(5deg); opacity: .78; }
        .program-friendly-card:hover::after,
        .program-friendly-card:focus-visible::after { opacity: 1; }
        .program-card-art {
          position:relative; display:grid; place-items:center; width:94px; height:94px;
          border-radius:28px; background:color-mix(in srgb, var(--world-accent) 13%, transparent);
          color:var(--world-accent);
          transition: transform 620ms cubic-bezier(.2,.8,.2,1), border-radius 620ms ease;
        }
        .program-card-art::before,.program-card-art::after {
          content:""; position:absolute; border:1.5px solid var(--world-accent); border-radius:50%;
          opacity:.28; pointer-events:none;
          transition: transform 700ms cubic-bezier(.2,.8,.2,1), opacity 500ms ease;
        }
        .program-card-art::before { inset:-9px 8px 8px -9px; transform:rotate(-18deg); }
        .program-card-art::after { inset:8px -9px -9px 8px; transform:rotate(24deg); }
        .program-friendly-card:hover .program-card-art,
        .program-friendly-card:focus-visible .program-card-art { transform:translate3d(0,-3px,0) rotate(-4deg) scale(1.045); border-radius:32px 24px 32px 24px; }
        .program-friendly-card:hover .program-card-art::before,
        .program-friendly-card:focus-visible .program-card-art::before { transform:rotate(12deg) scale(1.08); opacity:.55; }
        .program-friendly-card:hover .program-card-art::after,
        .program-friendly-card:focus-visible .program-card-art::after { transform:rotate(-10deg) scale(1.08); opacity:.5; }
        .program-card-image {
          position:absolute;
          z-index:0;
          top:22px;
          right:-8px;
          width:72%;
          height:58%;
          object-fit:contain;
          object-position:center right;
          opacity:.92;
          pointer-events:none;
          transform:translate3d(0,0,0) scale(1);
          transform-origin:72% 45%;
          filter:drop-shadow(0 16px 24px rgba(0,0,0,.10));
          -webkit-mask-image:linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%);
          mask-image:linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%);
          transition:transform 680ms cubic-bezier(.2,.8,.2,1), opacity 500ms ease;
        }
        .program-friendly-card:hover .program-card-image,
        .program-friendly-card:focus-visible .program-card-image {
          transform:translate3d(-5px,-5px,0) scale(1.055) rotate(-2deg);
          opacity:1;
        }
        .program-friendly-card-content { position:relative; z-index:2; }
        .program-friendly-card .program-card-art {
          width:48px;
          height:48px;
          margin-bottom:18px;
          border-radius:15px;
          background:color-mix(in srgb, var(--world-accent) 14%, rgba(255,255,255,.5));
        }
        .program-friendly-card .program-card-art svg { width:23px; height:23px; }
        .program-friendly-card:hover .program-card-art,
        .program-friendly-card:focus-visible .program-card-art { transform:translate3d(0,-2px,0) rotate(-3deg) scale(1.035); }
        @media (max-width: 640px) {
          .program-card-image { width:76%; height:55%; top:18px; right:-12px; opacity:.84; }
        }
        .program-card-splatter {
          position:absolute; right:22px; top:20px; width:150px; height:150px; pointer-events:none;
          opacity:0; transform:translate3d(0,0,0) scale(.72) rotate(-12deg);
          transition:transform 680ms cubic-bezier(.2,.8,.2,1), opacity 420ms ease;
          background:radial-gradient(circle at 50% 8%,var(--world-accent) 0 3px,transparent 4px),radial-gradient(circle at 85% 24%,var(--world-accent) 0 5px,transparent 6px),radial-gradient(circle at 18% 30%,var(--world-accent) 0 4px,transparent 5px),radial-gradient(circle at 68% 58%,var(--world-accent) 0 3px,transparent 4px),radial-gradient(circle at 30% 78%,var(--world-accent) 0 6px,transparent 7px),radial-gradient(circle at 90% 88%,var(--world-accent) 0 3px,transparent 4px);
        }
        .program-friendly-card:hover .program-card-splatter,
        .program-friendly-card:focus-visible .program-card-splatter { opacity:.42; transform:translate3d(0,0,0) scale(1) rotate(0deg); }
        @media (hover: none) {
          .program-friendly-card { will-change: auto; }
          .program-friendly-card:active { transform: scale(.99); }
        }
        .program-detail { background: rgba(255,255,255,.025); }
        .program-chip {
          border: 1px solid rgba(120,110,100,.25);
          background: rgba(120,110,100,.07);
          padding: 9px 13px;
          font-size: 12px;
        }
        .programs-light .program-detail { background: rgba(255,255,255,.55); }
        .program-detail {
          position:relative;
          isolation:isolate;
          border-color:rgba(255,255,255,.14);
          box-shadow:0 18px 60px rgba(0,0,0,.18);
          transition:border-color 420ms ease, box-shadow 520ms ease, transform 520ms cubic-bezier(.2,.8,.2,1);
        }
        .program-detail:hover {
          border-color:color-mix(in srgb,var(--world-accent) 48%,rgba(255,255,255,.18));
          box-shadow:0 26px 76px color-mix(in srgb,var(--world-accent) 12%,transparent),0 18px 45px rgba(0,0,0,.2);
          transform:translateY(-3px);
        }
        .program-detail-visual { position:relative; isolation:isolate; min-height:300px; overflow:hidden; }
        .program-detail-visual::before {
          content:""; position:absolute; inset:0; z-index:-1;
          background:radial-gradient(circle at 78% 20%,rgba(255,255,255,.72),transparent 36%),linear-gradient(145deg,rgba(255,255,255,.18),transparent 62%);
        }
        .program-detail-image {
          position:absolute; width:min(76%,390px); height:68%; right:2%; top:2%; object-fit:contain;
          filter:drop-shadow(0 22px 22px rgba(0,0,0,.13));
          transform:translate3d(0,0,0) rotate(-5deg);
          animation:detailFloat 5.5s ease-in-out infinite;
          transition:transform 650ms cubic-bezier(.2,.8,.2,1),filter 650ms ease;
        }
        .program-detail:hover .program-detail-image { transform:translate3d(-5px,-8px,0) rotate(-1deg) scale(1.045); filter:drop-shadow(0 28px 26px rgba(0,0,0,.18)); }
        .program-detail-index { position:absolute; right:18px; bottom:-38px; font-size:clamp(130px,19vw,220px); font-weight:900; line-height:1; letter-spacing:-.1em; opacity:.075; pointer-events:none; }
        .program-chip { transition:transform 220ms ease,border-color 220ms ease,background 220ms ease,box-shadow 220ms ease; cursor:default; }
        .program-chip:hover { transform:translateY(-3px); border-color:var(--world-accent); background:color-mix(in srgb,var(--world-accent) 12%,transparent); box-shadow:0 8px 20px color-mix(in srgb,var(--world-accent) 12%,transparent); }
        .program-outcome { border:1px solid rgba(255,255,255,.075); border-radius:12px; padding:11px 12px; background:rgba(255,255,255,.025); transition:transform 240ms ease,border-color 240ms ease,background 240ms ease; }
        .program-outcome:hover { transform:translateX(4px); border-color:color-mix(in srgb,var(--world-accent) 45%,transparent); background:color-mix(in srgb,var(--world-accent) 8%,transparent); }
        @keyframes detailFloat { 0%,100% { translate:0 0; } 50% { translate:0 -8px; } }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto !important; }
          .program-friendly-card,.program-card-art,.program-card-image,.program-card-splatter,.program-detail,.program-chip,.program-outcome { transition:none !important; }
          .program-detail-image { animation:none; }
          .program-friendly-card:hover,.program-friendly-card:focus-visible,.program-detail:hover { transform:none !important; }
        }

            `}
</style>

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[15%] top-[10%] h-[400px] w-[400px] rounded-full bg-orange-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-[5%] right-[10%] h-[300px] w-[300px] rounded-full bg-purple-500/[0.04] blur-[120px]" />
      </div>

      {/* Primary navigation */}
      <nav
        aria-label="Main navigation"
        className="absolute left-0 top-0 z-30 flex min-h-20 w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-6 md:h-20 md:flex-nowrap md:px-12 md:py-0"
      >
        <a href="#top" className="flex items-center gap-3">
         <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-orange-500/40 bg-white">
  <img
    src="/logo.png"
    alt="Elevate Tech Center logo"
    className="h-full w-full object-contain"
  />
</div>

          <div>
            <p className="text-sm font-bold tracking-[0.16em]">
              ELEVATE
            </p>
            <p className="text-[9px] tracking-[0.28em] text-white/40">
              TECH CENTER
            </p>
          </div>
        </a>

        <div className="order-3 flex w-full items-center justify-center gap-4 text-[10px] text-white/65 sm:gap-6 sm:text-xs md:order-none md:w-auto">
          <a href="#programs" className="rounded-sm transition-colors hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500">
            Courses
          </a>
          <a href="#journey" className="rounded-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500">
            Find your path
          </a>
          <a href="#future-room" className="hidden rounded-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500 sm:inline">
            Future Room
          </a>
          <a href="#founder" className="hidden rounded-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500 lg:inline">
            Our story
          </a>
          <a href="#contact" className="rounded-sm transition-colors hover:text-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="group flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-xs font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-[0_8px_28px_rgba(249,115,22,0.25)]"
        >
          Let's talk
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </nav>

      {/* =====================================================
          01. HERO
          This section is permanent and independent.
      ====================================================== */}
    <section
  id="top"
  className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-32"
>
        {/* Hero background video: public/hero.mp4 */}
 <video
  className="absolute inset-0 z-0 h-full w-full object-cover"
  src="/hero.mp4"
  autoPlay
  muted
  loop
  playsInline
  aria-hidden="true"
/>

        {/* Dark overlay keeps the headline readable */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/55 to-[#090909]" />
        <div className="absolute inset-0 z-[1] bg-black/20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mb-8 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-orange-500" />
          <SectionLabel>Education · Opportunity · Growth</SectionLabel>
          <span className="h-px w-8 bg-orange-500" />
        </motion.div>

       <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.1 }}
  className="relative z-10 max-w-6xl text-center text-4xl font-black leading-[0.92] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[110px]"
>
  {typedText.split("\n")[0]}
  <br />

  {typedText.split("\n")[1]}
  <br />

  <span className="relative ml-3 inline-block text-orange-500">
    {typedText.split("\n")[2]}

    {typedText === headline && (
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute -bottom-2 left-0 h-1 w-full origin-left bg-orange-500"
      />
    )}
  </span>

  {typedText === headline && (
    <span className="text-orange-500">.</span>
  )}

  <motion.span
    animate={{ opacity: [1, 0, 1] }}
    transition={{ duration: 0.8, repeat: Infinity }}
    className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-1 bg-orange-500"
  />
</motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative z-10 mt-8 max-w-xl text-center text-sm leading-7 text-white/75 md:text-base"
        >
          We believe in your potential, even when you don't see it yet.
          No matter where you come from or where you are today,
          we're here to help you grow.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={scrollToSurvey}
          className="group relative z-10 mt-8 flex items-center gap-4 rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-black transition hover:bg-orange-400"
        >
          Let's find your next step
          <ArrowRight
            size={17}
            className="transition group-hover:translate-x-1"
          />
        </motion.button>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-white/45"
        >
          <span className="text-[9px] uppercase tracking-[0.3em]">
            Discover your path
          </span>
          <ArrowDown size={14} />
        </motion.div>
      </section>

      {/* =====================================================
          02. PERSONAL JOURNEY SURVEY
      ====================================================== */}
      <section
        id="journey"
        className="relative border-t border-white/[0.08] px-6 py-24 md:py-32"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <SectionLabel>Your journey starts here</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Every journey is different.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/45">
              Tell us a little about yourself. We'll help you discover
              a place to begin.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-6 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/[0.08] blur-[90px]" />

            {surveyComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10 text-orange-400">
                  <Sparkles size={22} />
                </div>

                <SectionLabel>Your next chapter</SectionLabel>

                <h3 className="mt-4 text-3xl font-bold md:text-4xl">
                  {surveyResponse.title}
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
                  {surveyResponse.message}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35">
                    Your three choices
                  </p>
                  <p className="mt-3 text-sm font-medium text-orange-300">
                    {journey.label}
                  </p>
                  <p className="mt-2 text-sm text-white/75">
                    {surveyResponse.focus}
                  </p>
                  <p className="mt-2 text-xs text-white/40">
                    {surveyResponse.stage}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setSelectedRoomObject("door")
                      document.getElementById("future-room")?.scrollIntoView({
                        behavior: "smooth",
                      })
                    }}
                    className="flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-xs font-semibold text-black transition hover:bg-orange-400"
                  >
                    Explore your next step
                    <ArrowRight size={15} />
                  </button>

                  <button
                    onClick={resetSurvey}
                    className="rounded-full border border-white/10 px-6 py-3.5 text-xs text-white/50 transition hover:border-white/30 hover:text-white"
                  >
                    Start again
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-orange-400">
                    0{surveyStep + 1} / 03
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Your personal journey
                  </p>
                </div>

                <div className="mt-4 h-[2px] w-full bg-white/10">
                  <motion.div
                    animate={{ width: `${((surveyStep + 1) / 3) * 100}%` }}
                    className="h-full bg-orange-500"
                  />
                </div>

                <AnimatePresence mode="wait">
                  {surveyStep === 0 && (
                    <motion.div
                      key="survey-goal"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="mt-8"
                    >
                      <h3 className="text-2xl font-bold md:text-3xl">
                        What brings you to Elevate?
                      </h3>
                      <p className="mt-3 text-sm text-white/45">
                        There's no wrong place to begin.
                      </p>

                      <div className="mt-7 grid gap-3 md:grid-cols-3">
                        {Object.entries(journeys).map(([key, item]) => (
                          <button
                            key={key}
                            onClick={() => setGoal(key)}
                            className={`flex min-h-24 items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                              goal === key
                                ? "border-orange-500 bg-orange-500/10 text-white"
                                : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25"
                            }`}
                          >
                            {item.label}
                            {goal === key && (
                              <Check size={16} className="shrink-0 text-orange-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {surveyStep === 1 && journey && (
                    <motion.div
                      key="survey-interest"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="mt-8"
                    >
                      <h3 className="text-2xl font-bold md:text-3xl">
                        {journey.question}
                      </h3>
                      <p className="mt-3 text-sm text-white/45">
                        Choose whatever feels right.
                      </p>

                      <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {journey.options.map((option) => (
                          <button
                            key={option}
                            onClick={() => setInterest(option)}
                            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                              interest === option
                                ? "border-orange-500 bg-orange-500/10 text-white"
                                : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25"
                            }`}
                          >
                            {option}
                            {interest === option && (
                              <Check size={16} className="shrink-0 text-orange-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {surveyStep === 2 && (
                    <motion.div
                      key="survey-stage"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="mt-8"
                    >
                      <h3 className="text-2xl font-bold md:text-3xl">
                        Where are you right now?
                      </h3>
                      <p className="mt-3 text-sm text-white/45">
                        This helps us understand your starting point.
                      </p>

                      <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {stages.map((item) => (
                          <button
                            key={item}
                            onClick={() => setStage(item)}
                            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                              stage === item
                                ? "border-orange-500 bg-orange-500/10 text-white"
                                : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25"
                            }`}
                          >
                            {item}
                            {stage === item && (
                              <Check size={16} className="shrink-0 text-orange-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  {surveyStep > 0 ? (
                    <button
                      onClick={backSurvey}
                      className="text-xs text-white/40 transition hover:text-white"
                    >
                      ← Back
                    </button>
                  ) : (
                    <span className="text-xs text-white/25">
                      Take your time
                    </span>
                  )}

                  <button
                    onClick={continueSurvey}
                    disabled={
                      (surveyStep === 0 && !goal) ||
                      (surveyStep === 1 && !interest) ||
                      (surveyStep === 2 && !stage)
                    }
                    className="flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3 text-xs font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {surveyStep === 2 ? "Discover my next step" : "Continue"}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================
          03. FUTURE ROOM
          This is independent from the hero and survey.
      ====================================================== */}
      <section
        id="future-room"
        className="relative border-t border-white/[0.08] px-5 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <SectionLabel>Explore the world of Elevate</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              A place for every beginning.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/45">
              Take a look around. Each object represents a different
              way to begin your journey.
            </p>
          </div>

          {/* Room scene */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0d0d] p-3 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.05),transparent_65%)]" />

            <div className="relative mx-auto aspect-[1.15/1] w-full max-w-4xl sm:aspect-[1.7/1]">
              {/* Back wall */}
              <div className="absolute inset-x-[4%] top-[4%] h-[72%] border border-white/[0.06] bg-[#111111] shadow-[inset_0_0_100px_rgba(0,0,0,0.7)]">
                {/* Window */}
                <div className="absolute right-[8%] top-[12%] h-[42%] w-[27%] overflow-hidden border border-white/10 bg-[#111820]">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/40 via-[#101820] to-[#080808]" />
                  <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-[#080b0e]" />
                  <div className="absolute bottom-[35%] left-0 right-0 h-px bg-cyan-100/10" />
                  <div className="absolute bottom-0 left-[30%] top-0 w-px bg-white/[0.08]" />
                  <div className="absolute bottom-0 right-[30%] top-0 w-px bg-white/[0.08]" />
                </div>

                {/* Wall art */}
                <div className="absolute left-[10%] top-[15%] flex h-[28%] w-[20%] items-center justify-center border border-white/[0.08] bg-[#0b0b0b]">
                  <div className="relative h-[65%] w-[65%]">
                    <div className="absolute bottom-0 left-[15%] h-[65%] w-[22%] bg-orange-500/70" />
                    <div className="absolute bottom-0 left-[42%] h-[85%] w-[22%] bg-orange-500" />
                    <div className="absolute bottom-0 left-[69%] h-[45%] w-[22%] bg-orange-500/40" />
                  </div>
                </div>

                <div className="absolute left-[10%] top-[48%]">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">
                    ELEVATE / 001
                  </p>
                  <p className="mt-2 text-[10px] tracking-[0.15em] text-white/35">
                    A future worth building
                  </p>
                </div>
              </div>

              {/* Floor */}
              <div className="absolute bottom-[4%] left-[4%] right-[4%] h-[28%] bg-[#0d0d0d] [clip-path:polygon(0_0,100%_0,88%_100%,12%_100%)]">
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:50px_35px]" />
              </div>

              {/* Door */}
              <button
                onClick={() => setSelectedRoomObject("door")}
                aria-label="Explore your next step"
                className="group absolute bottom-[21%] left-[7%] z-10 h-[47%] w-[19%]"
              >
                <div className="absolute inset-0 border border-orange-500/20 bg-[#050505] transition group-hover:border-orange-400/60">
                  <div className="absolute inset-[8%] border border-orange-500/20 bg-gradient-to-t from-orange-500/[0.06] to-transparent transition group-hover:from-orange-500/[0.16]" />
                  <motion.div
                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute bottom-0 left-1/2 h-[70%] w-[70%] -translate-x-1/2 bg-orange-500/10 blur-2xl"
                  />
                  <div className="absolute bottom-[8%] left-1/2 h-[70%] w-[50%] -translate-x-1/2 border border-orange-400/30" />
                  <div className="absolute right-[15%] top-1/2 h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_#f97316]" />
                </div>
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/35 transition group-hover:text-orange-300 sm:text-[9px]">
                  The next step
                </span>
              </button>

              {/* Desk */}
              <div className="absolute bottom-[17%] left-[29%] z-10 h-[17%] w-[54%]">
                <div className="absolute inset-x-0 top-0 h-[22%] border border-white/10 bg-[#29231f] shadow-[0_8px_20px_rgba(0,0,0,0.5)]" />
                <div className="absolute inset-x-[2%] top-[22%] h-[60%] bg-[#171411]" />
                <div className="absolute bottom-0 left-[7%] h-[58%] w-[5%] bg-[#100f0e]" />
                <div className="absolute bottom-0 right-[7%] h-[58%] w-[5%] bg-[#100f0e]" />
                <div className="absolute left-[35%] right-[35%] top-[48%] h-px bg-white/[0.08]" />
              </div>

              {/* Laptop */}
              <button
                onClick={() => setSelectedRoomObject("laptop")}
                aria-label="Explore technical learning"
                className="group absolute bottom-[34%] left-[48%] z-20 h-[25%] w-[25%]"
              >
                <div className="absolute bottom-[15%] left-[12%] h-[78%] w-[76%] rounded-t-md border border-white/20 bg-[#050505] transition group-hover:border-orange-400/50 group-hover:shadow-[0_0_35px_rgba(249,115,22,0.12)]">
                  <div className="absolute inset-[6%] overflow-hidden bg-[#0b0d0e]">
                    <div className="absolute left-[10%] top-[18%] h-1 w-[42%] bg-orange-500/70" />
                    <div className="absolute left-[10%] top-[32%] h-1 w-[65%] bg-white/10" />
                    <div className="absolute left-[10%] top-[44%] h-1 w-[52%] bg-white/10" />
                    <div className="absolute bottom-[12%] left-[10%] flex gap-1">
                      <span className="h-3 w-3 bg-orange-500/50" />
                      <span className="h-3 w-3 bg-purple-500/40" />
                      <span className="h-3 w-3 bg-cyan-500/40" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-[7%] left-0 right-0 h-[12%] rounded-b-md border border-white/10 bg-[#373431] [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]" />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/35 transition group-hover:text-orange-300 sm:text-[9px]">
                  Learn technology
                </span>
              </button>

              {/* Book */}
              <button
                onClick={() => setSelectedRoomObject("book")}
                aria-label="Explore beginner learning"
                className="group absolute bottom-[31%] left-[35%] z-20 h-[12%] w-[12%]"
              >
                <div className="absolute inset-0 rotate-[-8deg] border border-white/10 bg-[#27201c] transition group-hover:rotate-[-3deg] group-hover:border-fuchsia-400/40">
                  <div className="absolute bottom-[12%] left-[12%] right-[12%] top-[12%] border-l border-white/10">
                    <div className="absolute left-[15%] top-[25%] h-px w-[65%] bg-fuchsia-300/30" />
                    <div className="absolute left-[15%] top-[40%] h-px w-[50%] bg-white/15" />
                    <div className="absolute left-[15%] top-[55%] h-px w-[60%] bg-white/15" />
                  </div>
                </div>
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/35 transition group-hover:text-fuchsia-300 sm:text-[9px]">
                  Start from zero
                </span>
              </button>

              {/* Compass */}
              <button
                onClick={() => setSelectedRoomObject("compass")}
                aria-label="Explore career guidance"
                className="group absolute bottom-[30%] right-[20%] z-20 flex h-[10%] w-[10%] items-center justify-center rounded-full border border-cyan-400/20 bg-[#121719] transition group-hover:border-cyan-300/60 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]"
              >
                <Compass
                  size={24}
                  strokeWidth={1}
                  className="text-cyan-300/70 transition group-hover:text-cyan-200"
                />
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-white/35 transition group-hover:text-cyan-300 sm:text-[9px]">
                  Find direction
                </span>
              </button>

              {/* Desk lamp */}
              <div className="pointer-events-none absolute bottom-[34%] right-[12%] z-10 h-[24%] w-[13%]">
                <div className="absolute bottom-0 left-[30%] h-[8%] w-[40%] rounded-full bg-[#292929]" />
                <div className="absolute bottom-[8%] left-[48%] h-[65%] w-[4%] origin-bottom rotate-[18deg] bg-[#393939]" />
                <div className="absolute right-[8%] top-[5%] h-[22%] w-[65%] rotate-[18deg] rounded-t-full border border-white/10 bg-[#292929]" />
                <motion.div
                  animate={{ opacity: [0.15, 0.3, 0.15] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute right-0 top-[18%] h-[45%] w-[80%] rounded-full bg-orange-400/20 blur-2xl"
                />
              </div>

              {/* Room prompt */}
              <div className="absolute bottom-[7%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[9px] uppercase tracking-[0.25em] text-white/35">
                <Lightbulb size={12} className="text-orange-400/70" />
                Explore the room
              </div>
            </div>

            <div className="relative mt-3 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[9px] uppercase tracking-[0.2em] text-white/25">
              <span>Elevate Tech Center</span>
              <span className="hidden sm:inline">A place for every beginning</span>
              <span>Room 001</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          04. EXPLORE OUR PROGRAMS
      ====================================================== */}
      <section id="programs" className="programs-section relative overflow-hidden border-t border-white/[0.08] px-5 py-24 md:px-12 md:py-32">
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>04 / Explore our programs</SectionLabel>
            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Learn something. <span className="text-orange-500">Build something.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 opacity-65 sm:text-base">
              Whether you're using a computer for the first time or ready to build an app, there's a place to start. Pick an area and see what you can learn.
            </p>
          </div>

          <div className="mt-20 grid gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {learningWorlds.map((world) => (
              <motion.button
                key={world.id}
                type="button"
                onClick={() => setSelectedWorld(world.id)}
                aria-pressed={selectedWorld === world.id}
                aria-expanded={selectedWorld === world.id}
                aria-controls="world-detail"
                className={`program-friendly-card group relative min-h-[390px] cursor-pointer overflow-hidden rounded-[28px] border-2 p-8 text-left sm:p-9 ${selectedWorld === world.id ? "program-friendly-card-active" : ""}`}
                style={{ "--world-accent": world.accent, "--world-card": world.card, "--world-ink": world.ink }}
              >
                <img
                  src={world.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="program-card-image"
                />
                <div className="program-card-splatter" />
                <div className="program-friendly-card-content flex h-full min-h-[320px] flex-col">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]" style={{ borderColor: `${world.accent}55`, color: world.accent }}>
                      {world.number} / 07
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-40">Explore</span>
                  </div>
                  <div className="mt-auto max-w-[88%] pt-28 sm:pt-32">
                    <div className="program-card-art">
                      <world.icon size={23} strokeWidth={1.7} />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.17em] opacity-60">{world.category}</p>
                    <h3 className="mt-3 text-[26px] font-extrabold leading-[1.08] tracking-tight sm:text-[30px]">{world.name}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 opacity-75">{world.statement}</p>
                    <div className="mt-5 flex items-center gap-2 text-xs font-extrabold" style={{ color: world.accent }}>
                      Explore this program <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"/>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
          {selectedWorld && (
          <motion.div
            id="world-detail"
            initial={{ opacity: 0, y: 22, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 14, height: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24 overflow-hidden"
          >
          <div
            className="program-detail mt-10 overflow-hidden rounded-[28px] border"
            style={{ "--world-accent": learningWorlds.find((item) => item.id === selectedWorld)?.accent || "#f97316" }}
          >
            <AnimatePresence mode="wait">
              {learningWorlds.filter((world) => world.id === selectedWorld).map((world) => (
                <motion.div
                  key={world.id}
                  initial={{ opacity: 0, y: 24, scale: 0.985, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, scale: 0.99, filter: "blur(3px)" }}
                  transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.85 }}
                  className="grid md:grid-cols-[0.85fr_1.15fr]"
                >
                  <div
                    className="program-detail-visual flex min-h-[340px] flex-col justify-end p-7 sm:min-h-[390px] sm:p-10"
                    style={{ backgroundColor: world.card, color: world.ink, "--world-accent": world.accent }}
                  >
                    <img src={world.image} alt={`${world.name} illustration`} className="program-detail-image" loading="lazy" />
                    <span className="relative z-10 w-fit rounded-full border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em]" style={{ borderColor: `${world.accent}55`, color: world.accent, background: "rgba(255,255,255,.36)" }}>
                      Program {world.number} <span className="mx-1 opacity-40">/</span> {world.category}
                    </span>
                    <h3 className="relative z-10 mt-5 max-w-sm text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{world.name}</h3>
                    <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 opacity-80">{world.description}</p>
                    <span className="program-detail-index">{world.number}</span>
                  </div>

                  <div className="relative p-7 sm:p-10" style={{ "--world-accent": world.accent }}>
                    <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-[0.08] blur-[65px]" style={{ backgroundColor: world.accent }} />
                    <div className="relative flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500">
                        <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_14px_rgba(249,115,22,.8)]" />
                        Your learning path
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedWorld(null)}
                        aria-label="Close program details"
                        className="rounded-full border border-current/15 p-2 opacity-55 transition duration-300 hover:-rotate-90 hover:border-orange-500/50 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <h4 className="relative mt-3 text-xl font-bold tracking-tight sm:text-2xl">Explore what you can learn</h4>
                    <div className="relative mt-5 flex flex-wrap gap-2">
                      {world.courses.map((course, index) => (
                        <motion.span
                          key={course}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.06 * index, duration: 0.3 }}
                          className="program-chip rounded-full"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>

                    <div className="relative mt-8">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">What you'll be able to work towards</p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {world.outcomes.map((outcome, index) => (
                          <motion.li
                            key={outcome}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.12 + index * 0.07, duration: 0.3 }}
                            className="program-outcome flex items-start gap-2 text-sm leading-6 opacity-85"
                          >
                            <span className="mt-0.5 font-bold" style={{ color: world.accent }}>✓</span>
                            <span>{outcome}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative mt-8 flex flex-col gap-4 border-t border-current/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-md text-xs leading-6 opacity-55">Not sure where to begin? Tell us a little about your goals and we'll help you choose.</p>
                      <button
                        type="button"
                        onClick={() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" })}
                        className="group inline-flex w-fit items-center gap-3 rounded-full bg-orange-500 px-5 py-3 text-xs font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-[0_10px_26px_rgba(249,115,22,.2)]"
                      >
                        Find my starting point <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          </motion.div>
          )}
          </AnimatePresence>

          <p className="mt-8 text-center text-xs leading-6 opacity-50">
            New to technology? That's completely fine. We'll help you begin with the basics.
          </p>
        </div>
      </section>

            {/* Room object information panel */}
      <AnimatePresence>
        {activeRoomObject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRoomObject(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl sm:rounded-3xl sm:p-10"
            >
              <div
                className="absolute right-0 top-0 h-48 w-48 rounded-full opacity-10 blur-[80px]"
                style={{ backgroundColor: activeRoomObject.color }}
              />

              <div className="relative flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border"
                  style={{
                    color: activeRoomObject.color,
                    borderColor: `${activeRoomObject.color}40`,
                    backgroundColor: `${activeRoomObject.color}12`,
                  }}
                >
                  <ActiveRoomIcon size={22} strokeWidth={1.5} />
                </div>

                <button
                  onClick={() => setSelectedRoomObject(null)}
                  aria-label="Close panel"
                  className="rounded-full border border-white/10 p-2 text-white/45 transition hover:border-white/30 hover:text-white"
                >
                  <X size={17} />
                </button>
              </div>

              <p
                className="relative mt-8 text-[10px] uppercase tracking-[0.3em]"
                style={{ color: activeRoomObject.color }}
              >
                {activeRoomObject.eyebrow}
              </p>

              <h2 className="relative mt-4 max-w-lg text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">
                {activeRoomObject.title}
              </h2>

              <p className="relative mt-5 max-w-lg text-sm leading-7 text-white/55">
                {activeRoomObject.description}
              </p>

              <div className="relative mt-7 flex flex-wrap gap-2">
                {activeRoomObject.details.map((detail) => (
                  <span
                    key={detail}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                  >
                    {detail}
                  </span>
                ))}
              </div>

              <div className="relative mt-9 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  onClick={() => setSelectedRoomObject(null)}
                  className="text-left text-xs text-white/35 transition hover:text-white/70"
                >
                  Back to the room
                </button>

                <button
                  onClick={() => setSelectedRoomObject("door")}
                  className="group flex items-center justify-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-xs font-semibold text-black transition hover:bg-orange-400"
                >
                  Let's find your next step
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 05. FOUNDER */}
      <FounderSection />

      {/* 06. CONTACT */}
      <ContactSection />

      {/* Footer */}
      <footer className="relative border-t border-white/[0.08] px-6 py-8 text-center">
        <p className="text-xs text-white/35">
          You deserve a great future.
        </p>
        <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/20">
          ELEVATE TECH CENTER · RISE TOGETHER
        </p>
      </footer>
    </main>
  )
}

export default App
