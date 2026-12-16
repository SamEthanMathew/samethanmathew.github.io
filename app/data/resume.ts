/** Resume content — drives both the /resume page and the generated PDF. */

export interface ResumeEntry {
  title: string;
  org?: string;
  meta: string; // date / location line, right-aligned
  bullets: string[];
}

export const resume = {
  name: "Sam Ethan Mathew",
  contacts: [
    { label: "samethanmathew.work@gmail.com", href: "mailto:samethanmathew.work@gmail.com" },
    { label: "(669) 269-5144", href: "tel:+16692695144" },
    { label: "github.com/SamEthanMathew", href: "https://github.com/SamEthanMathew" },
    { label: "linkedin.com/in/sam-mathew-1a9778254", href: "https://linkedin.com/in/sam-mathew-1a9778254" },
  ],
  education: {
    school: "Carnegie Mellon University",
    meta: "Pittsburgh, PA · May 2028",
    degree: "B.S. in Statistics & Machine Learning, Additional Major in Artificial Intelligence",
    coursework:
      "Operating Systems Concepts, Data Structures, Principles of Imperative Computation, Linear Algebra, Probability & Random Processes, Optimization, Deep Learning, Applied Machine Learning, Discrete Mathematics",
    honors:
      "MIT Hard Mode (1 of 100 global invitees), CMU ProdHacks (1st Place), Jane Street Estimathon (1st Place), Physical AI Sprint (1st Place, 2026)",
  },
  experience: [
    {
      title: "Engineering Project Contributor, AlloyDB Omni",
      org: "Google Cloud Databases University Collaboration Program · CMU ScottyLabs",
      meta: "Pittsburgh, PA · Sep 2026 — Dec 2026",
      bullets: [
        "Built pgdelta, a PostgreSQL page-level delta refresh tool for AlloyDB Omni standby rebuilds, using keyed 8 KiB page hashes and WAL streaming to refresh an existing copy after timeline divergence.",
        "On a 50 GB live HammerDB TPROC-C showcase run, refreshed in 121 seconds versus 168–181 seconds for pg_basebackup and sent 77 GB versus 117–120 GB between machines.",
      ],
    },
    {
      title: "Robotics Learning Researcher",
      org: "OpenDroids",
      meta: "San Francisco, CA · May 2026 — Aug 2026",
      bullets: [
        "Ported the R2D3 dual-arm mobile manipulator from Gazebo into NVIDIA Isaac Sim 6.0, rebuilding its full URDF/USD model with PhysX drives, so the team could run high-fidelity contact and whole-body experiments in sim before touching hardware.",
        "Built a Python control SDK for the ported robot, integrating Lula inverse kinematics, motion planning, and real-time collision checking behind one clean interface that runs a complete navigate, grasp, and place mission from a single reusable API call.",
      ],
    },
    {
      title: "Robot Learning Researcher",
      org: "CMU Robotics Institute, R-PAD Lab (advised by Prof. David Held)",
      meta: "Pittsburgh, PA · Jan 2026 — Present",
      bullets: [
        "Contributed to the uncertainty strategy that selects which tool-use plans to try on hardware and which predictions to trust when choosing the next action.",
        "Built and evaluated simulated repair tasks in FixIt to study how vision-language agents locate a fault, correct it, and decide when to stop.",
      ],
    },
    {
      title: "Systems & Data Infrastructure Engineering Intern",
      org: "Solo Tech",
      meta: "Remote · May 2025 — Aug 2025",
      bullets: [
        "Cut real-time telemetry latency by 35% and log-processing runtime by 60%, by rewriting the services in low-latency C++ and Python and adding automated signal-quality checks that caught corrupt data early, before it could reach the production pipeline.",
        "Shipped releases 50% more often across a full summer of production deployments, by building Docker containerization and C++ unit-test CI/CD pipelines that caught broken builds automatically and blocked them from merging before review.",
      ],
    },
  ] as ResumeEntry[],
  projects: [
    {
      title: "Out of Sight",
      org: "CMU 11-785, Introduction to Deep Learning",
      meta: "Fall 2026",
      bullets: ["Studied motion through occlusion using a CNN and LSTM in a four-person team. Our best checkpoint reached 1.55-pixel validation RMSE on hidden positions. I presented the wall-rebound and curved-track experiments."],
    },
    {
      title: "Real-Time Voice-Controlled Robot Agent",
      org: "C++, Python, ROS2, Linux",
      meta: "Aug 2025",
      bullets: [
        "Converted a spoken command into physical motion in under 250 milliseconds, timed in live tests on real robot hardware, by building a C++ and Python control pipeline that maps recognized intent onto a structured, validated motion command.",
        "Ran one shared control interface across two different robot platforms with zero code changes, by validating every command against explicit safety limits and a deterministic fail-safe fallback path before the controller could command any motion.",
      ],
    },
    {
      title: "Multi-Threaded Concurrent Storage Engine",
      org: "C++20, Linux, POSIX",
      meta: "Jan 2026",
      bullets: [
        "Cut worst-case (P99) write latency by 45% under heavy multithreaded load, by engineering a concurrent LSM-tree storage engine in C++20 with lock-free write buffers, memory-mapped file I/O, and Bloom-filter key lookups on the read path.",
        "Debugged a write-throughput ceiling nobody could explain, by profiling the live system on Linux with perf and eBPF kernel traces, tracing it to disk-page allocation logic and clearing it with a thread-safe, fully retuned buffer pool manager.",
      ],
    },
    {
      title: "AI Code-Search Engine (Sweep-AI)",
      org: "C++, Python, Tree-sitter",
      meta: "Jan 2026",
      bullets: [
        "Dropped median code-symbol lookup from 24ms to 7ms while raising recall to 80.6%, by rebuilding a coding assistant's search layer in C++ around a Tree-sitter parser and compact 50-token summaries of every function and type in the repository.",
        "Shrank the context sent to the model 12×, from 30K to 2.5K tokens, and cut wrong-file retrievals by over 30 percentage points, by adding sub-millisecond intent classification across six task types and a strict, enforced per-query token budget.",
      ],
    },
  ] as ResumeEntry[],
  publications: [
    {
      title:
        "Adapting World Models from VLM Plans for Robotic Tool Use",
      org: "Amber Li, Sam Ethan Mathew, Maxim Likhachev, David Held",
      meta: "Submitted to ICRA 2027",
      bullets: [
        "Trained a world model on the outcomes of successful and failed robot actions, then used it to rank new plans before execution.",
        "In the hardware study, Ball in Ring success rose from 9.3% with direct plan execution to 100% after adaptation. Cut Dough rose from 37.3% to 60%, and Reach from 32% to 60%.",
      ],
    },
  ] as ResumeEntry[],
  leadership: [
    {
      title: "Head of AI, ScottyLabs (Labrador Incubator)",
      org: "Carnegie Mellon University",
      meta: "2025 — Present",
      bullets: [
        "Set the technical direction for a student-run software organization's AI arm, running design and code reviews for every team inside its Labrador incubator and translating hard engineering trade-offs into clear terms a non-specialist can act on.",
      ],
    },
  ] as ResumeEntry[],
  skills: [
    { group: "Languages", items: "Python, C++ (C++14/17/20), C, CUDA, Java, SQL, Go" },
    {
      group: "Robotics & ML",
      items:
        "PyTorch, Diffusion Models, World Models, Vision-Language Models, Reinforcement Learning, ROS2, NVIDIA Isaac Sim, Gazebo, URDF/USD, Inverse Kinematics, Motion Planning, State Estimation, Franka Panda",
    },
    {
      group: "Systems",
      items:
        "Linux, Multithreading, Lock-Free Concurrency, Real-Time IPC, Debugging & Profiling (perf, eBPF), Git, CI/CD, Docker, Unit Testing",
    },
    { group: "Math", items: "Linear Algebra, Optimization, Probability" },
  ],
};
