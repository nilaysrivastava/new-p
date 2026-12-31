import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

import sbcl from "../../assets/images/projects/sbcl.png";
import mha from "../../assets/images/projects/mha.png";
import er from "../../assets/images/projects/expression-atlas.png";
import voib from "../../assets/images/projects/voib-listening-room.png";
import foode from "../../assets/images/projects/foode.png";
import fd from "../../assets/images/projects/fd.png";
import ik from "../../assets/images/projects/instakart-live.jpg";
import fa from "../../assets/images/projects/fa.png";
import ledgergym from "../../assets/images/projects/ledgergym.jpg";
import opspilot from "../../assets/images/projects/opspilot.jpg";
import trustgraph from "../../assets/images/projects/trustgraph.jpg";

const projects = [
  {
    title: "LedgerGym",
    image: ledgergym,
    accent: "from-blue-300 via-sky-200 to-stone-200",
    metric: "RL environment · verifier",
    imageAlt:
      "LedgerGym landing page showing a ledger cube, a lost response and a verifier card confirming the effect",
    description:
      "A Gymnasium-compatible RL environment for tool-using agents. The agent reconciles refunds on a small SQLite ledger while the environment injects the faults real systems have: competing writes, lost acknowledgements, stale reads and delayed settlement. Reward comes from ten checks on the final state rather than the agent's own report, so a confident but wrong finish still scores -1.",
    highlights: [
      "Verifier rejected 1,000/1,000 invalid states and accepted 180/180 valid ones; a totals-only grader would have passed 540 bad states",
      "GPT-OSS 20B and 120B trials over native tool calling surfaced a stale-amount over-refund the API accepted",
      "50 tests, exact replay of 158 recorded tool calls, and 4,200 scripted rollouts regenerated in CI",
    ],
    technologies: [
      "Gymnasium",
      "Python",
      "SQLite",
      "Reward Design",
      "Verifiers",
      "Tool-Calling LLMs",
    ],
    github: "https://github.com/nilaysrivastava/LedgerGym",
    demo: "https://nilaysrivastava.github.io/LedgerGym/",
  },
  {
    title: "OpsPilot",
    image: opspilot,
    accent: "from-sky-200 via-blue-300 to-slate-200",
    metric: "MCP agent · human approval",
    imageAlt:
      "OpsPilot landing page with a preview of the agent reading a ticket, drafting a reply and waiting for approval to send it",
    description:
      "A human-in-the-loop AI agent for support operations. Describe a task in plain language and the agent plans the tool calls, runs the read-only ones through a Model Context Protocol server, and queues anything that changes data for approval in a Next.js dashboard. An evaluation harness compares rules, TF-IDF, zero-shot and LoRA-fine-tuned MiniLM, and local Qwen2.5 planners on synthetic support tasks.",
    highlights: [
      "LoRA fine-tune of 76,423 parameters (0.34%) raised intent-routing accuracy from 69.9% to 97.1% on 312 held-out synthetic examples",
      "On 62 agent tasks written after a code freeze, TF-IDF still beat LoRA (93.5% vs 90.3%); a probe traced the gap to a ticket-ID shortcut in the training data",
      "0 unapproved side effects in every planner configuration tested",
    ],
    technologies: [
      "MCP",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "LoRA",
      "Agent Evaluation",
    ],
    github: "https://github.com/nilaysrivastava/opspilot",
    demo: "https://opspilot-jade.vercel.app",
  },
  {
    title: "TrustGraph Review",
    image: trustgraph,
    accent: "from-blue-300 via-sky-200 to-stone-200",
    metric: "Graph ML · AWS serverless",
    imageAlt:
      "TrustGraph Review landing page with the headline Investigate the structure between ordinary events and a human review required card",
    description:
      "Finds groups of payment accounts that may be working together, explains why, and leaves the decision to a person. Identifiers become keyed tokens, accounts are linked through what they share, and a relational GraphSAGE model with a novelty detector opens one evidence-backed case per ring. It runs serverless on AWS as a public demo with fictional payments, and every decision stays in an audit trail.",
    highlights: [
      "Found 81% of fraud rings across 80 synthetic test worlds while pulling 1.7% of honest accounts into a case",
      "A separate XGBoost benchmark on 590,540 real card payments (IEEE-CIS) reached 0.69 PR-AUC, where chance is about 0.03, on later weeks",
      "Repeat-safe event handling and transactional decisions, backed by 182 Python, 20 frontend and 21 browser tests",
    ],
    technologies: [
      "PyTorch",
      "GraphSAGE",
      "AWS Lambda",
      "Step Functions",
      "DynamoDB",
      "Next.js",
    ],
    github: "https://github.com/nilaysrivastava/trustgraph-review-aws",
    demo: "https://main.ddjyqasxhf3qa.amplifyapp.com",
  },
  {
    title: "InstaKart",
    image: ik,
    accent: "from-blue-300 via-sky-200 to-stone-200",

    metric: "Situation-to-cart planning",
    imageAlt:
      "InstaKart comparing Fastest, Best Value and Most Complete carts for a shopping situation",
    description:
      "A situation-aware shopping platform that turns everyday needs into inventory-backed carts. Compare Fastest, Best Value and Most Complete options, then save a cart, place a prototype order and track it. Groq-assisted planning includes a built-in fallback; Supabase powers accounts, private shopping data and role-protected inventory administration.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Groq"],
    github: "https://github.com/nilaysrivastava/InstaKart",
    demo: "https://instakart-nilay.onrender.com",
  },
  {
    title: "FinAssist AI",
    image: fa,
    accent: "from-sky-200 via-blue-300 to-slate-200",

    metric: "GenAI Assistant",

    description:
      "A GenAI-powered financial assistant built to handle customer-support and finance-related queries through a conversational interface. The system combines retrieval-augmented generation, hybrid search, tool calling, structured customer/loan/payment lookups, clarification handling, and guarded responses to deliver accurate answers from policy knowledge bases and operational data through a FastAPI backend and React frontend.",

    technologies: ["FastAPI", "React", "LLM", "GenAI", "RAG", "Tool Calling"],

    github: "https://github.com/nilaysrivastava/FinAssist-AI",
    demo: "https://finassist-ai-five.vercel.app/",
  },
  {
    title: "SBCL-SN",
    image: sbcl,
    accent: "from-blue-300 via-blue-300 to-stone-200",

    metric: "97.33% F1",

    description:
      "A structural balance-aware framework for signed network analysis that predicts trust and distrust relationships in social and financial networks. The framework employs Graph Neural Networks, contrastive learning, signed random walks, and centrality-based augmentations to learn robust node representations and improve link sign prediction.",

    technologies: ["PyTorch", "DGL", "GNNs", "Contrastive Learning"],

    github: "https://github.com/nilaysrivastava/SBCL-SN",
    demo: "https://github.com/nilaysrivastava/SBCL-SN",
  },

  {
    title: "MentalHealthAid-Autism",
    image: mha,
    accent: "from-sky-100 via-sky-200 to-sky-200",

    metric: "Sentence-BERT",

    description:
      "A knowledge-driven autism support system that retrieves relevant answers for the users based upon real-world Quora discussions. The system employs topic modeling, entity extraction, Sentence-BERT embeddings, and hybrid retrieval techniques to improve query understanding and information discovery.",

    technologies: ["NLP", "Sentence-BERT", "LDA", "Python"],

    github: "https://github.com/nilaysrivastava/MentalHealthAid-Autism",
    demo: "https://github.com/nilaysrivastava/MentalHealthAid-Autism",
  },

  {
    title: "Expression Atlas",
    image: er,
    accent: "from-blue-300 via-blue-300 to-stone-200",
    metric: "83.6% · FERPlus test",
    imageAlt:
      "Expression Atlas detecting a face and displaying all seven expression scores in its live experiment console",
    description:
      "An interactive facial-expression lab built around my own residual CNN, trained from scratch on FERPlus crowd annotations. Analyze portraits or opt-in webcam frames, inspect seven-class scores and export observations. A duplicate-audited pipeline achieved 83.6% on eligible held-out FERPlus images (macro F1: 0.701), with per-class weaknesses and original-label results published alongside the benchmark.",
    technologies: [
      "TensorFlow",
      "ONNX Runtime",
      "FastAPI",
      "OpenCV",
      "FERPlus",
    ],
    github: "https://github.com/nilaysrivastava/OpenCV-EmotionRecognition",
    demo: "https://expression-atlas-nilay.onrender.com",
  },

  {
    title: "Voib",
    image: voib,
    accent: "from-sky-200 via-blue-300 to-sky-100",
    metric: "Independent listening room",
    imageAlt:
      "Voib's editorial record collection with original instrumentals and a persistent bottom audio player",
    description:
      "An independent listening room with a paper-and-brass visual identity. Ten original instrumentals play directly through a persistent audio player, while 32 official YouTube recordings are organized by genre, artist and composer. Includes saved records, licensed audio uploads, secure accounts, scoped demo administration and Stripe test-mode subscriptions.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Stripe"],
    github: "https://github.com/nilaysrivastava/Nextjs-voib",
    demo: "https://voib-nilay.onrender.com",
  },

  {
    title: "FoodE",
    image: foode,
    accent: "from-blue-300 via-blue-300 to-stone-200",

    metric: "Full Stack",

    description:
      "Food ordering platform with authentication, menu management, cart workflows, and backend services designed for a seamless ordering experience.",

    technologies: ["React", "Node.js", "MongoDB", "Express"],

    github: "https://github.com/nilaysrivastava/FoodE",
    demo: "https://github.com/nilaysrivastava/FoodE",
  },

  {
    title: "Face-Deduplication",
    image: fd,
    accent: "from-sky-100 via-sky-200 to-sky-200",

    metric: "EPIC 7.0",

    description:
      "AI-powered loan onboarding system with face deduplication and liveness detection for secure identity verification and fraud prevention.",

    technologies: ["OpenCV", "Flask", "Face Recognition", "Computer Vision"],

    github:
      "https://github.com/nilaysrivastava/face-deduplication-TVScreditEPIC7.0",
    demo: "https://github.com/nilaysrivastava/face-deduplication-TVScreditEPIC7.0",
  },
];

const projectMicroStatus = [
  "reward: grounded in state",
  "side effects: approved first",
  "decision: left to a person",
  "status: shipped",
  "edge cases: acknowledged",
  "iteration: ongoing",
  "details: intentional",
  "complexity: contained",
  "status: operational",
  "tools: guarded",
  "parity: verified",
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="
        relative
        overflow-hidden
        border-t
        border-blue-300/20
        bg-black/30
        py-24
        sm:py-28
        lg:py-36
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1600px]
          px-5
          sm:px-8
          lg:px-12
        "
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            grid
            gap-8
            border-b
            border-white/15
            pb-12
            lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.65fr)]
            lg:items-end
            lg:gap-20
            lg:pb-16
          "
        >
          <div>
            <div
              className="
                section-label
                mb-6
              "
            >
              Selected Work
            </div>

            <h2
              className="
                font-display
                text-[clamp(3.5rem,8vw,8.5rem)]
                font-semibold
                leading-[0.84]
                tracking-[-0.06em]
                text-white
            "
            >
              Featured <span className="text-blue-300">Projects</span>
            </h2>
          </div>

          <p
            className="
              max-w-2xl
              border-l
              border-blue-300/65
              pl-5
              text-sm
              leading-7
              text-slate-300
              sm:pl-7
              sm:text-base
              sm:leading-8
              lg:ml-auto
            "
          >
            Building impactful systems across
            <span className="font-semibold text-blue-300">
              {" "}
              Machine Learning
            </span>
            ,<span className="font-semibold text-sky-100"> Graph Learning</span>
            ,
            <span className="font-semibold text-sky-200"> Computer Vision</span>
            , and
            <span className="font-semibold text-sky-100">
              {" "}
              Software Engineering
            </span>
            .
          </p>
        </motion.div>

        <div
          className="
            border-b
            border-white/15
          "
        >
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={project.title}
                data-cursor-hint="view project"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="
                  group
                  relative
                  border-t
                  border-white/15
                  py-8
                  transition-colors
                  duration-500
                  hover:bg-blue-300/[0.025]
                  sm:py-10
                  xl:grid
                  xl:grid-cols-[64px_minmax(0,0.95fr)_minmax(360px,1fr)_160px]
                  xl:items-start
                  xl:gap-8
                  xl:py-12
                "
              >
                <div
                  className="
                    mb-5
                    flex
                    items-center
                    justify-between
                    xl:mb-0
                    xl:block
                  "
                >
                  <span
                    className="
                      font-mono-tech
                      text-[10px]
                      tracking-[0.2em]
                      text-sky-200
                    "
                  >
                    {number}
                  </span>
                  <span
                    className="
                      font-mono-tech
                      text-[9px]
                      uppercase
                      tracking-[0.12em]
                      text-sky-100/75
                      xl:mt-5
                      xl:block
                      xl:[writing-mode:vertical-rl]
                    "
                  >
                    {project.metric}
                  </span>
                </div>

                <div
                  className="
                    min-w-0
                    xl:pr-6
                  "
                >
                  <div
                    className="
                      relative
                      mb-7
                      aspect-[16/10]
                      md:aspect-[16/8]
                      md:w-[68%]
                      overflow-hidden
                      border
                      border-blue-300/25
                      bg-[#0a0705]
                      lg:w-[58%]
                      xl:aspect-[16/10]
                      xl:w-full
                    "
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full
                        w-full
                        object-cover
                      "
                    />
                    <span
                      className="
                        pointer-events-none
                        absolute
                        inset-0
                        bg-[linear-gradient(135deg,transparent_55%,rgba(231,91,22,0.16))]
                      "
                    />
                  </div>

                  <motion.h3
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                    }}
                    className="
                      font-display
                      text-[clamp(2.2rem,3.8vw,4.5rem)]
                      font-medium
                      leading-[0.92]
                      tracking-[-0.05em]
                      text-white
                      [overflow-wrap:anywhere]
                      transition-colors
                      duration-300
                      group-hover:translate-x-2
                      group-hover:text-blue-300
                    "
                  >
                    {project.title}
                  </motion.h3>

                  <span
                    className="
                      mt-3
                      block
                      translate-y-1
                      font-mono-tech
                      text-[8px]
                      uppercase
                      tracking-[0.14em]
                      text-sky-200/60
                      opacity-0
                      transition-all
                      duration-300
                      group-hover:translate-y-0
                      group-hover:opacity-100
                    "
                  >
                    {projectMicroStatus[index]}
                  </span>
                </div>

                <div
                  className="
                    min-w-0
                    mt-6
                    xl:mt-0
                  "
                >
                  <p
                    className="
                      max-w-2xl
                      text-sm
                      leading-7
                      text-slate-300
                    "
                  >
                    {project.description}
                  </p>

                  {project.highlights && (
                    <ul
                      className="
                        mt-5
                        max-w-2xl
                        space-y-2
                      "
                    >
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="
                            flex
                            gap-3
                            text-[13px]
                            leading-6
                            text-slate-400
                          "
                        >
                          <span
                            className="
                              mt-[10px]
                              h-1
                              w-1
                              shrink-0
                              rotate-45
                              bg-blue-300/70
                            "
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div
                    className="
                      mt-6
                      flex
                      flex-wrap
                      items-center
                      gap-y-2
                    "
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="
                            flex
                            items-center
                            font-mono-tech
                            text-[10px]
                            uppercase
                            tracking-[0.1em]
                            text-white/45
                            transition-colors
                            duration-200
                            hover:text-sky-100
                          "
                      >
                        {techIndex > 0 && (
                          <span
                            className="
                                mx-2.5
                                h-1
                                w-1
                                rotate-45
                                bg-blue-300/65
                              "
                          />
                        )}
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="
                    mt-7
                    flex
                    flex-wrap
                    gap-5
                    xl:mt-0
                    xl:flex-col
                    xl:items-end
                    xl:gap-4
                  "
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hint="view source"
                    className="
                      group/action
                      flex
                      items-center
                      gap-2
                      border-b
                      border-white/25
                      pb-1.5
                      font-mono-tech
                      text-[10px]
                      uppercase
                      tracking-[0.12em]
                      text-white/65
                      transition-all
                      duration-300
                      hover:border-blue-300
                      hover:text-blue-300
                    "
                  >
                    <FaGithub />
                    GitHub Repo
                    <FaArrowUpRightFromSquare
                      className="
                        transition-transform
                        duration-300
                        group-hover/action:-translate-y-0.5
                        group-hover/action:translate-x-0.5
                      "
                    />
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hint={
                      project.demo === project.github
                        ? "view project details"
                        : "open live demo"
                    }
                    className="
                      group/action
                      flex
                      items-center
                      gap-2
                      border-b
                      border-white/25
                      pb-1.5
                      font-mono-tech
                      text-[10px]
                      uppercase
                      tracking-[0.12em]
                      text-white/65
                      transition-all
                      duration-300
                      hover:border-blue-300
                      hover:text-blue-300
                    "
                  >
                    {project.demo === project.github
                      ? "Project details"
                      : "Live demo"}
                    <FaArrowUpRightFromSquare
                      className="
                        transition-transform
                        duration-300
                        group-hover/action:-translate-y-0.5
                        group-hover/action:translate-x-0.5
                      "
                    />
                  </a>
                </div>

                <span
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-px
                    w-full
                    origin-left
                    scale-x-0
                    bg-gradient-to-r
                    from-sky-200
                    via-stone-200
                    to-transparent
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-x-100
                  "
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
