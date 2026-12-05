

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
  Sun,
  Moon,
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
    id: "origin",
    number: "01",
    name: "THE ORIGIN",
    category: "Programming foundations",
    statement: "Before you build anything, learn how to think.",
    description: "Build a strong foundation in programming logic, problem solving and the languages that power software.",
    courses: ["C", "C++", "Python", "Java", "Programming Logic"],
    outcomes: ["Understand core programming concepts", "Solve problems with structured logic", "Build confidence writing code"],
    accent: "#B7F36B",
    type: "terminal",
    tag: "START WITH THE FUNDAMENTALS",
  },
  {
    id: "canvas",
    number: "02",
    name: "THE CANVAS",
    category: "Frontend development",
    statement: "Turn ideas into things people can see and use.",
    description: "Explore the visual side of the web, from your first page to responsive interfaces and interactive React experiences.",
    courses: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    outcomes: ["Create responsive web pages", "Build interactive user interfaces", "Develop reusable React components"],
    accent: "#F58B55",
    type: "browser",
    tag: "DESIGN. BUILD. INTERACT.",
  },
  {
    id: "engine",
    number: "03",
    name: "THE ENGINE",
    category: "Full-stack development",
    statement: "Make the whole machine work.",
    description: "Connect interfaces, servers, APIs and databases to create complete applications from end to end.",
    courses: ["Node.js", "Express.js", "MERN Stack", "PERN Stack", "REST APIs"],
    outcomes: ["Build backend services and APIs", "Connect frontend and backend", "Create and deploy full-stack projects"],
    accent: "#FF6B35",
    type: "network",
    tag: "FROM FRONTEND TO BACKEND",
  },
  {
    id: "vault",
    number: "04",
    name: "THE VAULT",
    category: "Data and databases",
    statement: "Give information a structure.",
    description: "Learn how applications store, organise, retrieve and work with information.",
    courses: ["DBMS", "SQL", "MongoDB", "Data Modelling"],
    outcomes: ["Design and understand data structures", "Write useful database queries", "Work with relational and document databases"],
    accent: "#9AB8FF",
    type: "data",
    tag: "STRUCTURE THE INFORMATION",
  },
  {
    id: "unknown",
    number: "05",
    name: "THE UNKNOWN",
    category: "AI and emerging technology",
    statement: "Explore what technology makes possible next.",
    description: "Understand modern AI concepts and learn to use emerging tools thoughtfully through practical experiments.",
    courses: ["AI Fundamentals", "Prompt Engineering", "AI Tools", "Practical AI Workflows"],
    outcomes: ["Understand core AI concepts", "Write and refine useful prompts", "Apply AI tools to practical tasks"],
    accent: "#D6A4FF",
    type: "neural",
    tag: "EXPERIMENT WITH WHAT'S NEXT",
  },
  {
    id: "everyday",
    number: "06",
    name: "THE EVERYDAY",
    category: "Digital and productivity skills",
    statement: "Make everyday technology work for you.",
    description: "Build confidence with the essential computer and workplace skills used in study, work and daily life.",
    courses: ["Computer Fundamentals", "Microsoft Word", "Excel", "PowerPoint", "Typing"],
    outcomes: ["Use computers with confidence", "Create and manage documents and sheets", "Improve everyday digital productivity"],
    accent: "#FFD166",
    type: "grid",
    tag: "BUILD EVERYDAY CONFIDENCE",
  },
  {
    id: "launchpad",
    number: "07",
    name: "THE LAUNCHPAD",
    category: "Career readiness",
    statement: "Make your skills visible to the world.",
    description: "Prepare to present your work, communicate your strengths and take informed steps toward opportunities.",
    courses: ["Git & GitHub", "Resume Building", "Portfolio", "LinkedIn", "Interview Preparation"],
    outcomes: ["Showcase projects and skills", "Prepare a clear professional profile", "Practise communicating your work"],
    accent: "#FF8A65",
    type: "portal",
    tag: "TURN LEARNING INTO MOMENTUM",
  },
];

function ProgramArtwork({ type, accent }) {
  return (
    <div className={`program-art program-art-${type}`} style={{ "--world-accent": accent }} aria-hidden="true">
      {type === "terminal" && (
        <div className="terminal-window">
          <div className="terminal-top"><i/><i/><i/><span>origin.exe</span></div>
          <div className="terminal-code"><b>01</b><span>while (curious) &#123;</span><b>02</b><span className="indent">learn();</span><b>03</b><span className="indent">build();</span><b>04</b><span>&#125;</span><i className="terminal-cursor"/></div>
        </div>
      )}
      {type === "browser" && (
        <div className="browser-stack">
          <div className="browser-sheet browser-back"><span/><span/><span/></div>
          <div className="browser-sheet browser-front"><div className="browser-bar"><i/><i/><i/></div><div className="browser-hero"/><div className="browser-lines"><i/><i/><i/></div></div>
        </div>
      )}
      {type === "network" && (
        <div className="network-art"><i/><i/><i/><i/><i/><i/><i/><i/><span/><span/><span/></div>
      )}
      {type === "data" && (
        <div className="data-art"><i/><i/><i/><i/><i/><span>0101</span><span>1100</span><span>0011</span></div>
      )}
      {type === "neural" && (
        <div className="neural-art"><i/><i/><i/><i/><i/><i/><i/><i/><span/><span/><span/><span/></div>
      )}
      {type === "grid" && (
        <div className="grid-art"><i/><i/><i/><i/><i/><i/><i/><i/><b>MAKE<br/>IT<br/>USEFUL.</b></div>
      )}
      {type === "portal" && (
        <div className="portal-art"><i/><i/><i/><span/><b>GO<br/>BEYOND</b></div>
      )}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.35em] text-orange-400">
      {children}
    </p>
  )
}

function App() {
  const [goal, setGoal] = useState("")
  const [interest, setInterest] = useState("")
  const [stage, setStage] = useState("")
  const [surveyStep, setSurveyStep] = useState(0)
  const [surveyComplete, setSurveyComplete] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark"
    return window.localStorage.getItem("elevate-theme") || "dark"
  })

  useEffect(() => {
    window.localStorage.setItem("elevate-theme", theme)
  }, [theme])

  const [selectedRoomObject, setSelectedRoomObject] = useState(null)
  const [selectedWorld, setSelectedWorld] = useState("origin")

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
    <main className={`elevate-site min-h-screen overflow-hidden bg-[#090909] text-white selection:bg-orange-500 selection:text-black ${theme === "light" ? "elevate-light" : ""}`}>
      <style>{`
        .elevate-site {
          transition: background-color 250ms ease, color 250ms ease;
        }

        /* Light mode is intentionally limited to the learning / survey section.
           The video hero and Future Room remain cinematic and retain their art direction. */
        .elevate-light {
          background-color: #f6f4f0 !important;
          color: #201e1b !important;
        }
        .elevate-light #journey {
          background-color: #f6f4f0 !important;
          color: #201e1b !important;
          border-color: rgba(32, 30, 27, 0.12) !important;
        }
        .elevate-light #journey [class~="bg-[#111111]"],
        .elevate-light #journey [class~="bg-[#0d0d0d]"],
        .elevate-light #journey [class~="bg-[#0b0b0b]"],
        .elevate-light #journey [class~="bg-[#0b0d0e]"],
        .elevate-light #journey [class~="bg-[#101820]"],
        .elevate-light #journey [class~="bg-[#050505]"],
        .elevate-light #journey [class~="bg-[#080808]"],
        .elevate-light #journey [class~="bg-[#080b0e]"],
        .elevate-light #journey [class~="bg-[#100f0e]"],
        .elevate-light #journey [class~="bg-[#171411]"],
        .elevate-light #journey [class~="bg-[#27201c]"],
        .elevate-light #journey [class~="bg-[#29231f]"],
        .elevate-light #journey [class~="bg-[#292929]"],
        .elevate-light #journey [class~="bg-[#373431]"],
        .elevate-light #journey [class~="bg-[#393939]"],
        .elevate-light #journey [class~="bg-[#111820]"],
        .elevate-light #journey [class~="bg-[#121719]"] {
          background-color: #ffffff !important;
        }
        .elevate-light #journey [class*="bg-white/[0.03]"],
        .elevate-light #journey [class*="bg-white/[0.08]"],
        .elevate-light #journey [class~="bg-white/10"],
        .elevate-light #journey [class~="bg-white/15"] {
          background-color: rgba(32, 30, 27, 0.035) !important;
        }
        .elevate-light #journey [class*="border-white/"] {
          border-color: rgba(32, 30, 27, 0.14) !important;
        }
        .elevate-light #journey [class~="text-white"],
        .elevate-light #journey [class*="text-white/"] {
          color: #201e1b !important;
        }
        .elevate-light #journey [class*="text-white/20"] { color: rgba(32, 30, 27, 0.20) !important; }
        .elevate-light #journey [class*="text-white/25"] { color: rgba(32, 30, 27, 0.25) !important; }
        .elevate-light #journey [class*="text-white/30"] { color: rgba(32, 30, 27, 0.30) !important; }
        .elevate-light #journey [class*="text-white/35"] { color: rgba(32, 30, 27, 0.35) !important; }
        .elevate-light #journey [class*="text-white/40"] { color: rgba(32, 30, 27, 0.40) !important; }
        .elevate-light #journey [class*="text-white/45"] { color: rgba(32, 30, 27, 0.45) !important; }
        .elevate-light #journey [class*="text-white/50"] { color: rgba(32, 30, 27, 0.50) !important; }
        .elevate-light #journey [class*="text-white/55"] { color: rgba(32, 30, 27, 0.55) !important; }
        .elevate-light #journey [class*="text-white/60"] { color: rgba(32, 30, 27, 0.60) !important; }
        .elevate-light #journey [class*="text-white/65"] { color: rgba(32, 30, 27, 0.65) !important; }
        .elevate-light #journey [class*="text-white/75"] { color: rgba(32, 30, 27, 0.75) !important; }
        .elevate-light #journey .text-orange-300,
        .elevate-light #journey .text-orange-400 {
          color: #c2410c !important;
        }
        .elevate-light #journey .text-orange-400/70 {
          color: rgba(194, 65, 12, 0.78) !important;
        }
        .elevate-light #journey [class*="shadow-"] {
          --tw-shadow-color: rgba(32, 30, 27, 0.08);
        }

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

        @media (prefers-reduced-motion: reduce) {
          .elevate-site { transition: none; }
        }
      `}</style>
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[15%] top-[10%] h-[400px] w-[400px] rounded-full bg-orange-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-[5%] right-[10%] h-[300px] w-[300px] rounded-full bg-purple-500/[0.04] blur-[120px]" />
      </div>

      {/* Navigation */}
<nav className="absolute left-0 top-0 z-30 flex h-20 w-full items-center justify-between px-6 md:px-12">      <a href="#top" className="flex items-center gap-3">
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

        <div className="hidden items-center gap-8 text-xs text-white/45 md:flex">
          <a href="#journey" className="transition hover:text-white">
            Find your path
          </a>
          <a href="#future-room" className="transition hover:text-white">
            Explore the room
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/20 text-white/75 transition hover:border-orange-500/60 hover:text-orange-300"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            onClick={scrollToSurvey}
            className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs transition hover:border-orange-500/60 hover:bg-orange-500/10"
        >
          Find your path
          <ArrowUpRight
            size={14}
            className="text-orange-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
        </div>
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
          04. THE LEARNING UNIVERSE
          An experimental program explorer with seven distinct worlds.
      ====================================================== */}
      <section id="programs" className={`programs-section relative overflow-hidden border-t border-white/[0.08] px-5 py-24 md:px-12 md:py-32 ${theme === "light" ? "programs-light" : ""}`}>
        <div className="programs-noise pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="programs-intro grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <SectionLabel>04 / The learning universe</SectionLabel>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.32em] text-orange-400">A collection of skills, ideas & possibilities</p>
              <h2 className="mt-5 max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.075em] sm:text-7xl lg:text-[6.5rem]">
                DON'T JUST<br/>LEARN THE <span className="text-orange-500">RULES.</span>
                <span className="mt-2 block text-orange-500">REWRITE</span> YOUR WORLD.
              </h2>
            </div>
            <div className="max-w-md md:justify-self-end">
              <div className="mb-5 flex items-center justify-between border-b border-current/15 pb-3 text-[9px] uppercase tracking-[0.25em] opacity-50">
                <span>Elevate / Index 001</span><span>07 worlds</span>
              </div>
              <p className="text-sm leading-7 opacity-65 sm:text-base">
                There isn't one way to build a future. Explore different worlds of technology, discover what pulls you in, and find a place to begin.
              </p>
              <div className="mt-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-500">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-500/40"><ArrowDown size={15}/></span>
                Choose a world to explore
              </div>
            </div>
          </div>

          <div className="program-index mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            {learningWorlds.map((world, index) => (
              <motion.button
                key={world.id}
                type="button"
                onClick={() => {
                  setSelectedWorld(world.id);
                  document.getElementById("world-detail")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                aria-pressed={selectedWorld === world.id}
                className={`program-tile group relative min-h-[270px] overflow-hidden rounded-sm border p-5 text-left transition-colors duration-300 sm:min-h-[300px] ${index === 0 || index === 4 ? "lg:col-span-7" : index === 1 || index === 5 ? "lg:col-span-5" : "lg:col-span-4"} ${selectedWorld === world.id ? "program-tile-active" : ""}`}
                style={{ "--world-accent": world.accent }}
              >
                <div className="absolute inset-0 opacity-90"><ProgramArtwork type={world.type} accent={world.accent}/></div>
                <div className="program-tile-shade absolute inset-0"/>
                <div className="relative z-10 flex h-full min-h-[230px] flex-col justify-between sm:min-h-[260px]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[9px] font-semibold tracking-[0.25em] opacity-65">{world.number} / {world.tag}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition group-hover:border-orange-400 group-hover:bg-orange-500 group-hover:text-black">
                      <ArrowUpRight size={16}/>
                    </span>
                  </div>
                  <div>
                    <p className="mb-2 text-[9px] uppercase tracking-[0.25em] opacity-65">{world.category}</p>
                    <h3 className="text-3xl font-black tracking-[-0.06em] sm:text-4xl">{world.name}</h3>
                    <p className="mt-3 max-w-sm text-xs leading-5 text-white/70">{world.statement}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div id="world-detail" className="program-detail mt-5 scroll-mt-24 overflow-hidden border border-current/15">
            <AnimatePresence mode="wait">
              {learningWorlds.filter((world) => world.id === selectedWorld).map((world) => (
                <motion.div
                  key={world.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid md:grid-cols-[0.85fr_1.15fr]"
                >
                  <div className="relative min-h-[260px] overflow-hidden bg-[#111111] p-7 text-white sm:p-10">
                    <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: world.accent }}/>
                    <p className="relative text-[9px] font-semibold uppercase tracking-[0.3em]" style={{color:world.accent}}>Selected world / {world.number}</p>
                    <h3 className="relative mt-8 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-5xl">{world.name}</h3>
                    <p className="relative mt-5 max-w-sm text-sm leading-6 text-white/65">{world.description}</p>
                    <div className="relative mt-9 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/45">
                      <span className="h-1.5 w-1.5 rounded-full" style={{backgroundColor:world.accent}}/>
                      Explore this learning path
                    </div>
                  </div>
                  <div className="p-7 sm:p-10">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-orange-500">Inside this world</p>
                      <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">Learning collection</span>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {world.courses.map((course) => <span key={course} className="program-chip">{course}</span>)}
                    </div>
                    <div className="mt-9 grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.25em] opacity-45">What you'll work toward</p>
                        <ul className="mt-4 space-y-3">
                          {world.outcomes.map((outcome) => <li key={outcome} className="flex gap-2 text-xs leading-5 opacity-75"><span className="mt-1 text-orange-500">↗</span>{outcome}</li>)}
                        </ul>
                      </div>
                      <div className="flex flex-col justify-between gap-6">
                        <p className="text-xs leading-6 opacity-60">Course availability, duration and learning level can be discussed during counselling so the path matches your starting point.</p>
                        <button
                          type="button"
                          onClick={() => document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" })}
                          className="group inline-flex w-fit items-center gap-3 border-b border-orange-500 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500 transition hover:gap-5"
                        >
                          Ask about this path <ArrowRight size={14}/>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-5 border-t border-current/15 pt-5 text-[9px] uppercase tracking-[0.22em] opacity-45 sm:flex-row">
            <span>Not sure where to begin? That's okay.</span>
            <button type="button" onClick={() => document.getElementById("journey")?.scrollIntoView({behavior:"smooth"})} className="flex items-center gap-2 text-orange-500 opacity-100 hover:gap-4">
              Find your starting point <ArrowUpRight size={13}/>
            </button>
          </div>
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
