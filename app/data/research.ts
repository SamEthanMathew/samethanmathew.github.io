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
      "In AutoDRIVE, we tested whether a driving model trained for full-size vehicles could predict a scale car’s path. With the camera at the nose of the car, Alpamayo-1.5 outperformed our physics baseline in simulation, but took about 0.7 seconds per decision. We’re using the larger model offline to label driving data for a smaller policy that can run on a Jetson.",
    tags: ["Vision-Language Models", "Distillation", "ROS2", "Jetson", "Autonomous Driving"],
    status: "Next experiment: compare students trained on human laps, teacher labels, and both on a rearranged track.",
    links: [{ label: "GitHub", href: "https://github.com/SamEthanMathew/f1tenth" }],
  },
];

export const pastResearch: ResearchEntry[] = [
  {
    title: "Adapting World Models from VLM Plans for Robotic Tool Use",
    lab: "CMU Robotics Institute — R-PAD Lab",
    period: "2026",
    summary:
      "A robot can learn from a failed attempt to cut dough if it sees where the blade actually went. We use the outcomes of attempted plans to train a model that predicts what the robot will see next. It then compares candidate plans before acting. On hardware, direct execution and model-guided selection succeeded on 9.3% and 100% of Ball in Ring attempts, 37.3% and 60% on Cut Dough, and 32% and 60% on Reach.",
    tags: [
      "Active Learning",
      "Uncertainty Estimation",
      "World Models",
      "VLM Planning",
      "Diffusion Models",
      "Franka Panda",
    ],
    status:
      "Amber Li, Sam Ethan Mathew, Maxim Likhachev, and David Held. Submitted to ICRA 2027.",
    links: [{ label: "Project and robot videos", href: "https://vlm-wm-tool-use.github.io/" }],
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
