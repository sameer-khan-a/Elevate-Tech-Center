
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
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

  const [selectedRoomObject, setSelectedRoomObject] = useState(null)

  const journey = journeys[goal]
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white selection:bg-orange-500 selection:text-black">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[15%] top-[10%] h-[400px] w-[400px] rounded-full bg-orange-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-[5%] right-[10%] h-[300px] w-[300px] rounded-full bg-purple-500/[0.04] blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-6 md:px-12">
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

        <div className="hidden items-center gap-8 text-xs text-white/45 md:flex">
          <a href="#journey" className="transition hover:text-white">
            Find your path
          </a>
          <a href="#future-room" className="transition hover:text-white">
            Explore the room
          </a>
        </div>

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
      </nav>

      {/* =====================================================
          01. HERO
          This section is permanent and independent.
      ====================================================== */}
      <section
        id="top"
        className="relative flex min-h-[82vh] flex-col items-center justify-center px-6 pb-24 pt-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-orange-500" />
          <SectionLabel>Education · Opportunity · Growth</SectionLabel>
          <span className="h-px w-8 bg-orange-500" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-6xl text-center text-5xl font-black leading-[0.92] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[110px]"
        >
          YOU DESERVE
          <br />
          A GREAT
          <span className="relative ml-3 inline-block text-orange-500">
            FUTURE
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute -bottom-2 left-0 h-1 w-full origin-left bg-orange-500"
            />
          </span>
          <span className="text-orange-500">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-xl text-center text-sm leading-7 text-white/55 md:text-base"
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
          className="group mt-8 flex items-center gap-4 rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-black transition hover:bg-orange-400"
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
          className="absolute bottom-8 flex flex-col items-center gap-2 text-white/25"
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
                  Your future is still yours.
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                  {journey.ending}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs text-white/35">
                    Your starting point
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    {interest}
                  </p>
                  <p className="mt-1 text-xs text-white/40">
                    {stage}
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
