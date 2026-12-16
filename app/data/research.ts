/** Research page content — statement, problem statements, current + past work. */

export interface ResearchEntry {
  title: string;
  lab: string;
  advisor?: string;
  period: string;
  summary: string;
  tags: string[];
  status?: string;
  links?: { label: string; href: string }[];
}

export const researchInterest =
  "I work on robot learning — making learned policies reliable enough to act in the real world. My work sits where world models, vision-language models, and uncertainty meet: how a robot can tell when its own understanding is wrong and repair it before it fails.";

/** The questions driving the work. */
export const problemStatements = [
  "How can a robot know when it doesn't know — detecting that a learned policy is about to fail, before it does?",
  "How should a robot repair its own understanding online, adapting its world model from a handful of failed interactions instead of retraining from scratch?",
  "Can vision-language models supply the priors that make this adaptation sample-efficient and general across tasks and embodiments?",
];

export const currentResearch: ResearchEntry[] = [
  {
    title: "FixIt — Diagnosis, Verification, and Stopping in 3D Repair",
    lab: "CMU Robotics Institute — R-PAD Lab",
    advisor: "Prof. David Held",
    period: "Aug 2026 — Present",
    summary:
      "I study how vision-language agents repair malfunctioning articulated objects through tool use and physical tests. Recent work builds a geometry-tool harness and a 41-class benchmark. Development results show strong repairs when the agent receives feedback about success, while an honest pilot shows a gap between reaching a repair and knowing when to stop. This makes termination and verification central research questions, alongside search.",
    tags: ["VLM Agents", "Functional Repair", "Benchmarking", "PyBullet", "Termination"],
    status:
      "In progress · NeurIPS 2027 paper in preparation; reported results are preliminary and locked-test evaluation is ongoing.",
  },
  {
    title: "F1/10th — Teacher–Student Driving Policies",
    lab: "CMU Robotics Institute — F1/10th",
    advisor: "Prof. John Dolan",
    period: "Fall 2026 — Present",
    summary:
      "Building a pipeline that uses NVIDIA Alpamayo-2 as an offline teacher to label driving data, then distills those decisions into a compact student policy for a Jetson-powered F1/10th car. The work spans synchronized ROS bag extraction, waypoint and maneuver labels, student training, simulation evaluation, and ROS2 deployment.",
    tags: ["Vision-Language Models", "Distillation", "ROS2", "Jetson", "Autonomous Driving"],
    status: "Pipeline and deployment work in progress; performance figures in the repository are targets, not achieved results.",
    links: [{ label: "GitHub", href: "https://github.com/SamEthanMathew/f1tenth" }],
  },
];

export const pastResearch: ResearchEntry[] = [
  {
    title: "Uncertainty-Guided World-Model Adaptation for Robotic Tool Use",
    lab: "CMU Robotics Institute — R-PAD Lab",
    period: "2026",
    summary:
      "The dual-role uncertainty strategy at the core of an uncertainty-guided world-model adaptation method for robotic tool use. A five-model diffusion ensemble plays two roles: it selects the most informative vision-language-model plans to execute during training, and it gates unreliable plans at test time — letting the system adapt an action-conditioned world model from only ~20 plans per task. On a real Franka Panda arm this doubled manipulation success while cutting the physical trials required roughly tenfold.",
    tags: [
      "Active Learning",
      "Uncertainty Estimation",
      "World Models",
      "VLM Planning",
      "Diffusion Models",
      "Franka Panda",
    ],
    status:
      "“Uncertainty-Guided Adaptation of World Models from VLM Plans for Robotic Tool Use” — submitted to CoRL 2026 (under review).",
  },
  {
    title: "Graph-Based Planning for Moving-Target TSP",
    lab: "CMU Robotics Institute — Biorobotics Lab",
    period: "Aug 2025 — Dec 2025",
    summary:
      "Graph-based path planning for Moving-Target Traveling Salesman Problems. Built and benchmarked RRT*, A*, and related sampling and search planners on top of OMPL to route an agent through sequences of moving targets from start to goal, studying how planner choice trades path optimality against planning time.",
    tags: ["OMPL", "RRT*", "A*", "Path Planning", "C++", "Python"],
  },
];
