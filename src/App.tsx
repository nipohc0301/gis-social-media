import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  MessageSquare,
  Globe2,
  ArrowRight,
  ArrowLeft,
  Image as ImageIcon,
  House,
} from "lucide-react";

/* --------- Minimal UI primitives (Button / Card) --------- */

type ButtonVariant = "default" | "secondary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

function Button({ variant = "default", className = "", ...props }: ButtonProps) {
  const classes = [
    "btn",
    variant === "secondary" ? "btn-secondary" : "btn-primary",
    className,
  ]
    .join(" ")
    .trim();

  return <button className={classes} {...props} />;
}

/**
 * Social Media & Digital Device Addiction – Interactive Site
 * Pages
 *  - page1: cover + introduction + split gate
 *  - a/b/c: three teleported sections (biology / algorithms / social consequences)
 *  - conclusion: dopamine self-test with personalized solutions
 */

type Page = "page1" | "a" | "b" | "c" | "conclusion";

type Stage = "clean" | "attention" | "caution" | "highrisk";

export default function AddictionSite() {
  const [page, setPage] = useState<Page>("page1");
  const pendingScrollRef = useRef<string | null>(null);

  useEffect(() => {
    document.body.style.overflowY = "auto";
  }, [page]);

  useEffect(() => {
    if (page === "page1" && pendingScrollRef.current) {
      const target = pendingScrollRef.current;
      pendingScrollRef.current = null;
      requestAnimationFrame(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [page]);

  const go = (p: Page) => setPage(p);
  const backToGate = () => {
    pendingScrollRef.current = "#split-gate";
    go("page1");
  };

  return (
    <main className="app-root">
      {page === "page1" && (
        <PageOne
          onEnterA={() => go("a")}
          onEnterB={() => go("b")}
          onEnterC={() => go("c")}
        />
      )}
      {page === "a" && (
        <SectionA
          onBack={backToGate}
          onHome={() => go("page1")}
          onNext={() => go("b")}
        />
      )}
      {page === "b" && (
        <SectionB
          onBack={backToGate}
          onHome={() => go("page1")}
          onNext={() => go("c")}
        />
      )}
      {page === "c" && (
        <SectionC
          onBack={backToGate}
          onHome={() => go("page1")}
          onNext={() => go("conclusion")}
        />
      )}
      {page === "conclusion" && (
        <Conclusion onBack={backToGate} onHome={() => go("page1")} />
      )}
    </main>
  );
}

/* --------------------------------------------------
 * Shared small components
 * -------------------------------------------------- */

function TopBar({ title, onHome }: { title: string; onHome?: () => void }) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <ImageIcon className="topbar-icon" />
        <span className="topbar-title">
          Social Media &amp; Digital Device Addiction
        </span>
      </div>
      <div className="topbar-right">
        <span className="topbar-section-title">{title}</span>
        {onHome && (
          <Button variant="secondary" onClick={onHome}>
            <House className="icon-left" /> Home
          </Button>
        )}
      </div>
    </div>
  );
}

function FigureCard({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const hasValidCaption =
    caption && caption.trim() !== "" && caption.trim() !== "Source:";

  return (
    <figure className="figure-card">
      <img src={src} alt={alt} className="figure-image" />

      {hasValidCaption && (
        <figcaption className="figure-caption">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* --------------------------------------------------
 * Page 1 – Cover + Intro + Split Gate
 * -------------------------------------------------- */

function HeroSection({ onContinue }: { onContinue: () => void }) {
  return (
    <section id="cover" className="hero">
      <div className="hero-overlay" />
      <div className="hero-inner">
        <h1 className="hero-title">Click to Change Your Life</h1>
        <p className="hero-subtitle">
          How social media, recommendation algorithms, and dopamine loops
          quietly shape your choices every day.
        </p>

        <div className="hero-credits">
          <p className="credit-main">
            Yewon Ro · Jiyoon Shin · Youngmin Im · Sanghyeon Park
          </p>
          <p className="credit-sub">
            Website design &amp; development: Sanghyeon Park
          </p>
        </div>

        <div className="hero-actions">
          <Button onClick={onContinue}>Start</Button>
        </div>
        <motion.div
          className="hero-scroll-hint"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
        >
          <span>Scroll to read the introduction</span>
        </motion.div>
      </div>
    </section>
  );
}

function IntroductionBlock() {
  return (
    <section id="introduction" className="intro-section">
      <div className="intro-inner">
        <h2 className="section-title">Introduction</h2>

        <div className="intro-blocks">
          {/* Snapshot block */}
          <div className="intro-grid intro-grid-reverse-small">
            <div className="intro-text">
              <h3 className="block-title">Snapshot</h3>
              <p>
                Most of us live inside a constant stream of notifications,
                feeds, and infinite scroll. According to Pew Research (2023),
                95% of teens use smartphones, and 46% say they are online
                "almost constantly." Public-health studies show that around
                10–20% of adolescents display signs of problematic or addictive
                social media use.
              </p>
              <p>
                This is not just "using the phone a lot"—it often involves loss
                of control, mood dependence, and restlessness when offline.
                Checking the screen becomes less a choice and more a reflex.
              </p>
            </div>
            <FigureCard
              src="/images/0intro1.png"
              alt="Neon brain floating above a laptop screen full of code."
            />
          </div>

          {/* Causes block */}
          <div className="intro-grid intro-grid-normal">
            <FigureCard
              src="/images/algor2.png"
              alt="Stylized brain made of data points, representing algorithms reading our behavior."
            />
            <div className="intro-text">
              <h3 className="block-title">Causes</h3>
              <p>
                Social media platforms are built to capture and hold attention,
                not to protect well-being. Their design relies on variable
                rewards: likes, messages, and new content appear
                unpredictably, triggering dopamine responses that reinforce
                scrolling.
              </p>
              <p>
                Recommendation algorithms study what users pause on, click, and
                rewatch, then personalize feeds to keep them engaged longer.
                This creates a system where behavior and platform design
                continuously reinforce each other, making it difficult to
                disengage.
              </p>
            </div>
          </div>

          {/* Severity block (마지막 이미지는 하나만 사용) */}
          <div className="intro-grid intro-grid-reverse-small">
            <div className="intro-text">
              <h3 className="block-title">Severity</h3>
              <p>
                The impact goes beyond "too much screen time." Heavy,
                compulsive use is linked with sleep disruption, increased
                anxiety, reduced attention span, and comparison-based
                self-esteem pressure, especially among teens.
              </p>
              <p>
                Relationships may shift from presence to performance, and quiet
                moments start to feel uncomfortable. Understanding the
                mechanisms behind this cycle is the first step toward regaining
                control rather than being controlled.
              </p>
            </div>
            <FigureCard
              src="/images/0intro2.png"
              alt="Bar chart showing teens' social media usage increasing between 2012 and 2018."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SplitGateBlock({
  onA,
  onB,
  onC,
}: {
  onA: () => void;
  onB: () => void;
  onC: () => void;
}) {
  return (
    <section id="split-gate" className="split-gate">
      <div className="split-gate-inner">
        <header className="split-header">
          <h3>Choose a Path</h3>
          <p>Each section explores a different dimension of digital addiction.</p>
        </header>
        {/* 화면을 3등분하는 세 개의 큰 버튼 */}
        <div className="split-gate-grid">
          <GatePanel
            icon={<Brain />}
            title="A. Biology"
            subtitle="Dopamine, habit loops, and emotional reward"
            onClick={onA}
          />
          <GatePanel
            icon={<MessageSquare />}
            title="B. Algorithms"
            subtitle="Recommendation engines and engagement design"
            onClick={onB}
          />
          <GatePanel
            icon={<Globe2 />}
            title="C. Consequences"
            subtitle="Identity, comparison, and social effects"
            onClick={onC}
          />
        </div>
      </div>
    </section>
  );
}

function PageOne({
  onEnterA,
  onEnterB,
  onEnterC,
}: {
  onEnterA: () => void;
  onEnterB: () => void;
  onEnterC: () => void;
}) {
  const scrollToIntro = () => {
    document
      .querySelector("#introduction")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="page-one">
      <HeroSection onContinue={scrollToIntro} />
      <IntroductionBlock />
      <SplitGateBlock onA={onEnterA} onB={onEnterB} onC={onEnterC} />
    </div>
  );
}

function GatePanel({
  title,
  subtitle,
  icon,
  onClick,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="gate-panel">
      <div className="gate-panel-inner">
        <div className="gate-icon-wrap">{icon}</div>
        <div>
          <h4 className="gate-title">{title}</h4>
          <p className="gate-subtitle">{subtitle}</p>
        </div>
      </div>
    </button>
  );
}

/* --------------------------------------------------
 * Section A – Biology
 * -------------------------------------------------- */

function SectionA({
  onBack,
  onHome,
  onNext,
}: {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}) {
  return (
    <section className="section-page">
      <TopBar title="A. Biology of Addiction" onHome={onHome} />
      <div className="section-inner">
        <h2 className="section-title">A. Biology of Addiction</h2>
        <div className="section-grid">
          <div className="section-text">
            <p>
              Social media and digital devices have changed the way we think and
              behave. One major effect is the desire for instant gratification.
              Because we receive quick feedback such as likes, comments, and
              views, we start expecting rewards immediately. This makes it
              harder to stay focused for long periods and to wait for delayed
              satisfaction. As our sensitivity to rewards grows, so does the risk
              of addiction.
            </p>
            <p>
              Another issue is the tendency to compare ourselves with others
              online. Seeing the highlights of other people&apos;s lives can
              cause feelings of FOMO (fear of missing out) and lead to
              depression, anxiety, and low self-esteem. These emotional effects
              are especially strong for people who spend a lot of time on social
              media.
            </p>
          </div>
          <FigureCard
            src="/images/bio1.png"
            alt="Diagram of dopamine pathways and neurons in the brain."
            caption="Source: SimplyPsychology.org – Biological Psychology"
          />
        </div>

        <div className="section-grid section-grid-reverse">
          <FigureCard
            src="/images/bio2.png"
            alt="Glowing brain and close-up of active neurons."
            caption="Source: InterSTEM.us – Dopamine: The molecule that drives addiction"
          />
          <div className="section-text">
            <p>
              Social media also affects our sleep habits. The blue light from
              screens suppresses melatonin, the hormone that helps us sleep. As
              a result, many suffer from sleep problems, low concentration,
              increased stress, and a weakened immune system.
            </p>
            <p>
              Finally, social media activates the brain&apos;s reward system.
              Each like or comment releases dopamine, giving a brief feeling of
              pleasure. Over time, the brain demands more stimulation, leading
              to excessive phone use. Understanding these effects is important
              for maintaining both mental balance and healthy digital habits.
            </p>
          </div>
        </div>

        <div className="section-nav">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="icon-left" /> Back
          </Button>
          <Button onClick={onNext}>
            <ArrowRight className="icon-left" /> Next
          </Button>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
 * Section B – Algorithms & Design
 * -------------------------------------------------- */

function SectionB({
  onBack,
  onHome,
  onNext,
}: {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}) {
  return (
    <section className="section-page">
      <TopBar title="B. Algorithms & Design" onHome={onHome} />
      <div className="section-inner">
        <h2 className="section-title">B. Algorithms &amp; Design</h2>

        <div className="section-grid">
          <div className="section-text">
            <p>
              Social media platforms are built around recommendation systems that
              carefully study what holds your attention. Each pause, click, and
              reaction gives the system new information about you, and the
              platform uses this to shape a feed that feels incredibly personal.
              This creates a pattern where it becomes easy to stay longer than
              you planned, often without even noticing.
            </p>
            <p>
              The feed is arranged with emotional posts, short entertaining
              clips, and eye-catching visuals that guide you smoothly from one
              piece of content to the next. Notifications also play a role by
              pulling you back whenever your engagement slows. The Netflix
              documentary <em>The Social Dilemma</em> explains how these design
              choices are intentional and deeply tied to behavioral science.
            </p>
          </div>
          <FigureCard
            src="/images/algor1.png"
            alt="Poster of the Netflix documentary 'The Social Dilemma'."
            caption="Source: Netflix – The Social Dilemma"
          />
        </div>

        <div className="section-grid section-grid-reverse">
          <FigureCard
            src="/images/algor2.png"
            alt="Laptop with colorful code and a glowing holographic brain."
          />
          <div className="section-text">
            <p>
              The power of algorithmic traps comes from the way they take
              advantage of natural human tendencies. One of the strongest
              techniques is the use of uncertain rewards: you never know when the
              next post will amuse you, inform you, or surprise you, and that
              unpredictability makes you want to keep checking.
            </p>
            <p>
              Platforms also favor content that sparks strong emotional reactions
              because intense feelings usually keep people engaged. Social
              approval plays a part as well: likes and comments give brief
              moments of satisfaction that encourage you to return again and
              again. When you understand these methods, you can step back, set
              gentle boundaries, and build a healthier relationship with the
              digital world.
            </p>
          </div>
        </div>

        <div className="section-nav">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="icon-left" /> Back
          </Button>
          <Button onClick={onNext}>
            <ArrowRight className="icon-left" /> Next
          </Button>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
 * Section C – Social Consequences
 * -------------------------------------------------- */

function SectionC({
  onBack,
  onHome,
  onNext,
}: {
  onBack: () => void;
  onHome: () => void;
  onNext: () => void;
}) {
  return (
    <section className="section-page">
      <TopBar title="C. Social Consequences" onHome={onHome} />
      <div className="section-inner">
        <h2 className="section-title">C. Social Consequences</h2>

        <div className="section-grid">
          <div className="section-text">
            <p>
              In today&apos;s digital world, many people struggle with identity
              and self-image as online appearance often feels more important than
              real-life authenticity. A growing concern is body dysmorphia, a
              condition where individuals become preoccupied with perceived flaws
              in their appearance. Even when these flaws are small or invisible
              to others, they can create intense anxiety, low mood, and a desire
              to withdraw from others.
            </p>
            <p>
              Social media filters, edited photos, and unrealistic beauty
              standards deepen these insecurities and make it easy to feel
              inadequate when comparing oneself to idealized images.
            </p>
          </div>
          <FigureCard
            src="/images/social1.png"
            alt="Plastic doll face marked with cosmetic surgery lines and surrounded by syringes."
            caption="Source: TotalBeauty.com – Botox in your 20s"
          />
        </div>

        <p className="section-text-alone">
          Another challenge is the widening gap between real life and the
          polished lives people display online. Most users share only highlights
          such as successes, celebrations, and perfect moments while hiding
          stress or failure. This creates a distorted sense of normalcy and
          encourages constant comparison, which can damage self-worth and blur
          one&apos;s true sense of identity.
        </p>
        <p className="section-text-alone">
          Recognizing these pressures is an important step toward healing.
          Reminding ourselves that online content is often carefully curated can
          help soften harsh self-judgment. Building healthier digital habits,
          spending time with supportive people, and seeking guidance when needed
          can nurture a more grounded sense of identity. Appreciating who we are
          beyond appearance or online approval opens the door to a healthier and
          more confident self-image.
        </p>

        <div className="section-nav">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="icon-left" /> Back
          </Button>
          <Button onClick={onNext}>
            <ArrowRight className="icon-left" /> Next
          </Button>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------
 * Dopamine Test – Conclusion Page
 * -------------------------------------------------- */

function stageFromScore(total: number): Stage {
  if (total <= 20) return "clean";
  if (total <= 30) return "attention";
  if (total <= 40) return "caution";
  return "highrisk";
}

// Lightweight runtime checks for stage ranges
if (typeof console !== "undefined") {
  console.assert(stageFromScore(10) === "clean", "10 should be clean");
  console.assert(stageFromScore(20) === "clean", "20 should be upper bound of clean");
  console.assert(stageFromScore(21) === "attention", "21 should be attention");
  console.assert(stageFromScore(30) === "attention", "30 should be upper bound of attention");
  console.assert(stageFromScore(31) === "caution", "31 should be caution");
  console.assert(stageFromScore(40) === "caution", "40 should be upper bound of caution");
  console.assert(stageFromScore(41) === "highrisk", "41 should be highrisk");
  console.assert(stageFromScore(50) === "highrisk", "50 should be upper bound of highrisk");
}

function Conclusion({ onBack, onHome }: { onBack: () => void; onHome: () => void }) {
  return (
    <section className="section-page">
      <TopBar title="Conclusion – Dopamine Test" onHome={onHome} />
      <div className="section-inner section-inner-narrow">
        <h2 className="section-title centered">Digital Dopamine Test</h2>
        <DopamineTest />
        <div className="section-nav centered">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft className="icon-left" /> Back to Split
          </Button>
        </div>
      </div>
    </section>
  );
}

function DopamineTest() {
  const questions: string[] = [
    "I check my phone screen even when there are no notifications.",
    "I feel anxious or 'left out' when I don't check social media.",
    "The first and last thing I do in a day is check my phone.",
    "I often open social media or YouTube automatically while studying or working.",
    "My mood is strongly affected by likes, comments, or views on social media.",
    "I often lose track of time while scrolling through short-form videos (Reels, TikTok, Shorts).",
    "I feel empty or uncomfortable when I stop using digital devices.",
    "I frequently use my phone during meals, commuting, or other everyday moments.",
    "Stimulating content I see on social media tends to stick in my mind for a long time.",
    "Even when I try to reduce my screen time, I quickly go back to my usual habits.",
  ];

  const [answers, setAnswers] = useState<number[]>(() =>
    Array(questions.length).fill(0)
  );
  const [submitted, setSubmitted] = useState(false);

  const total = answers.reduce((sum, value) => sum + value, 0);
  const stage = stageFromScore(total);

  const handleSelect = (index: number, value: number) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers(Array(questions.length).fill(0));
    setSubmitted(false);
  };

  const allAnswered = answers.every((v) => v >= 1 && v <= 5);

  const renderSolution = () => {
    if (stage === "clean") {
      return (
        <div className="test-solution clean">
          <h3>Clean Zone (10–20 points)</h3>
          <p>
            This stage indicates healthy digital use that does not interfere with
            daily life. Users interact with devices intentionally and can
            regulate screen time effectively. The dopamine reward system is not
            overstimulated, allowing stable focus and emotional regulation.
          </p>
          <ul>
            <li>Continue using screen-time monitoring tools to maintain awareness.</li>
            <li>Keep notifications minimized.</li>
            <li>Maintain offline hobbies and physical activities.</li>
            <li>Review a weekly balance check: sleep, study, and social life.</li>
          </ul>
        </div>
      );
    }

    if (stage === "attention") {
      return (
        <div className="test-solution attention">
          <h3>Needs Attention (21–30 points)</h3>
          <p>
            Screen time is increasing, and unintentional scrolling occurs more
            often. This stage shows early signs of dopamine-driven behavior
            patterns.
          </p>
          <ul>
            <li>Identify time-consuming apps and set specific limits.</li>
            <li>Use a scheduled-check strategy (only 2–3 designated times per day).</li>
            <li>Keep a digital curtain: no screens for 1 hour before sleep.</li>
            <li>Restrict notifications further if necessary.</li>
          </ul>
        </div>
      );
    }

    if (stage === "caution") {
      return (
        <div className="test-solution caution">
          <h3>Caution Stage (31–40 points)</h3>
          <p>
            Device use begins to affect focus, sleep, academics, and emotional
            stability. Stress from social comparison and difficulty stopping
            usage are common.
          </p>
          <ul>
            <li>
              Use focus intervals (45–90 minutes) and keep devices physically
              distant while working.
            </li>
            <li>Add friction layers such as login PINs or delay timers.</li>
            <li>
              Build low-dopamine routines: walking, handwriting, face-to-face
              conversations.
            </li>
            <li>Involve teachers, parents, or counselors when needed.</li>
          </ul>
        </div>
      );
    }

    return (
      <div className="test-solution highrisk">
        <h3>High-Risk Stage (41–50 points)</h3>
        <p>
          Dopamine dependence strongly affects daily functioning. Academics,
          sleep, and relationships are significantly impacted, and withdrawal or
          self-esteem decline may occur.
        </p>
        <ul>
          <li>Seek professional counseling or digital addiction programs.</li>
          <li>Use environmental blockers (website blockers, strict app limits).</li>
          <li>Switch from high-stimulation platforms to reduced-stimulation modes.</li>
          <li>Ensure 3–4 offline hours every day.</li>
          <li>Prioritize restoring sleep, nutrition, and physical activity.</li>
        </ul>
      </div>
    );
  };

  return (
    <div className="dopamine-card">
      {!submitted && (
        <p className="test-scale">
          Choices: 1 = Not at all, 2 = No, 3 = Neutral, 4 = Yes, 5 = Absolutely
          yes
        </p>
      )}

      {!submitted ? (
        <>
          <p className="test-intro">
            Answer each question honestly. Your total score will generate a
            personalized conclusion.
          </p>
          <div className="test-questions">
            {questions.map((q, index) => (
              <div key={index} className="question-block">
                <p className="question-text">
                  {index + 1}. {q}
                </p>
                <div className="answer-buttons">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Button
                      key={value}
                      onClick={() => handleSelect(index, value)}
                      variant={answers[index] === value ? "default" : "secondary"}
                      className={
                        answers[index] === value
                          ? "answer-btn selected"
                          : "answer-btn"
                      }
                    >
                      {value}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="test-submit">
            <Button onClick={handleSubmit} disabled={!allAnswered}>
              Submit Test
            </Button>
          </div>
        </>
      ) : (
        <div className="test-result">
          <p className="test-score">Your Score: {total}</p>
          {renderSolution()}
          <div className="test-again">
            <Button onClick={handleReset}>Test Again</Button>
          </div>
        </div>
      )}
    </div>
  );
}