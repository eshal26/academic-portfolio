// All site content lives here. Edit this file to update the website.

export const profile = {
  name: "Eshal Ali",
  citationName: "E. Ali", // highlighted in author lists
  degree: "BS Computer & Information Sciences",
  institution: "Pakistan Institute of Engineering and Applied Sciences",
  institutionShort: "PIEAS",
  institutionUrl: "https://www.pieas.edu.pk/",
  location: "Islamabad, Pakistan",
  email: "eshalali68@gmail.com",
  github: "https://github.com/eshal26",
  linkedin: "https://www.linkedin.com/in/eshal-ali-653781253",
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv.pdf`,
  lastUpdated: "December 2026",
};

/** Hero: the highlighted phrase is typed out; each story line can be clicked. */
export const hero = {
  pre: "Developing",
  typed: ["explainable AI", "interpretable models"],
  post: "to understand the brain in psychiatric disorders.",
  intro: "I build AI models that",
  story: [
    "learn from complex brain activity,",
    "reveal neural biomarkers of psychiatric disorders,",
    "enable accessible neurotechnology.",
  ],
};

export const bio = [
  "I work at the intersection of **explainable AI**, **neuroscience** and **psychiatry**. I want AI models of brain activity that are not only accurate, but that rely on neurophysiologically meaningful signals, so they can reveal biomarkers of psychiatric disorders that clinicians can check.",
  "For my undergraduate thesis at PIEAS, advised by Dr. Naeem Akhter and Dr. Kamran Safdar, I used concept activation vectors (TCAV) to test which established EEG depression biomarkers a deep classifier encodes, and adapted the pipeline to portable consumer-grade headsets. This work was accepted at *IEEE FIT 2026*.",
];

export const stats = [
  { value: "91.3%", label: "accuracy, subject-independent 10-fold CV" },
  { value: "90.9%", label: "subject-level accuracy with a 10-channel headset setup" },
  { value: "6", label: "literature EEG biomarkers tested with TCAV" },
];

export type Publication = {
  key: string;
  shortName: string; // shown on the cover tile
  title: string;
  authors: string[]; // the entry equal to profile.citationName is highlighted
  venue: string;
  venueChip: string;
  dateLabel: string;
  status: string;
  summary: string;
  tags: string[];
  links?: { label: string; href: string }[];
  bibtex?: string;
};

export const publications: Publication[] = [
  {
    key: "nadeem2026fit",
    shortName: "Portable EEG · TCAV",
    title:
      "Towards Interpretable Portable EEG Depression Screening: XceptionTimePlus Classification with TCAV-Based Biomarker Explanations",
    authors: ["H. A. S. Nadeem", "E. Ali", "N. Akhter"],
    venue: "International Conference on Frontiers of Information Technology (FIT), co-sponsored by IEEE",
    venueChip: "IEEE FIT",
    dateLabel: "2026",
    status: "Accepted",
    summary:
      "Classifies major depressive disorder from resting-state EEG with XceptionTimePlus, then uses concept activation vectors to test which established depression biomarkers the model encodes, including in a portable 10-channel, 128 Hz configuration.",
    tags: ["EEG", "Interpretability", "Depression"],
    links: [{ label: "Code", href: "https://github.com/eshal26/Thesis-Code-Xceptiontime" }],
    bibtex: `@inproceedings{nadeem2026interpretable,
  title     = {Towards Interpretable Portable {EEG} Depression Screening: {XceptionTimePlus} Classification with {TCAV}-Based Biomarker Explanations},
  author    = {Nadeem, H. A. S. and Ali, Eshal and Akhter, Naeem},
  booktitle = {International Conference on Frontiers of Information Technology (FIT)},
  year      = {2026},
  note      = {Accepted}
}`,
  },
  {
    key: "ali2026cav",
    shortName: "Concept analysis · MDD",
    title: "Concept Activation Vector Analysis for Deep EEG Classification of Major Depressive Disorder",
    authors: ["E. Ali", "H. A. S. Nadeem", "N. Akhter"],
    venue: "Extended journal version",
    venueChip: "Journal",
    dateLabel: "In preparation",
    status: "In preparation",
    summary:
      "Extends the conference work with a full concept-activation analysis of six EEG depression biomarkers, each tested against random-concept controls and compared between MDD and control subjects.",
    tags: ["EEG", "Interpretability"],
  },
];

export type Direction = {
  title: string;
  color: "accent" | "blue" | "gold";
  art: "spectrum" | "concepts" | "headset";
  description: string;
  example: { label: string; title: string; text: string; href?: string };
};

export const directions: Direction[] = [
  {
    title: "Neural biomarkers of psychiatric disorders",
    color: "accent",
    art: "spectrum",
    description:
      "Quantifying EEG markers from the literature, such as frontal alpha asymmetry, band power, theta/beta ratio and inter-hemispheric coherence, and testing how they separate patients from controls.",
    example: {
      label: "IEEE FIT · 2026",
      title: "Depression screening from resting-state EEG",
      text: "A deep classifier reaching 91.3% accuracy under subject-independent cross-validation.",
      href: "#publications",
    },
  },
  {
    title: "Explainable AI for neuroscience",
    color: "blue",
    art: "concepts",
    description:
      "Using concept activation vectors to ask whether a model's internal representations encode known neurophysiological markers, with statistical tests against random controls.",
    example: {
      label: "Journal · in preparation",
      title: "Concept activation analysis",
      text: "Which of six EEG biomarkers does a deep model rely on, and does that differ between MDD and control subjects?",
      href: "#publications",
    },
  },
  {
    title: "Accessible neurotechnology",
    color: "gold",
    art: "headset",
    description:
      "Making screening models work on consumer-grade EEG, with fewer channels and lower sampling rates, so they could reach people outside specialist clinics.",
    example: {
      label: "Thesis · 2026",
      title: "10-channel, 128 Hz pipeline",
      text: "47% fewer channels than the clinical montage, with 90.9% subject-level accuracy on a held-out split.",
      href: "https://github.com/eshal26/Thesis-Code-Xceptiontime",
    },
  },
];

export type Entry = {
  kind: "Research" | "Teaching" | "Industry";
  title: string;
  org: string;
  orgDetail?: string;
  location?: string;
  date: string;
  link?: { label: string; href: string };
  bullets?: string[];
};

export const experience: Entry[] = [
  {
    kind: "Research",
    title: "Undergraduate Thesis: EEG-Based Depression Screening using Explainable AI",
    org: "PIEAS Computer Vision Lab",
    orgDetail: "Advisors: Dr. Naeem Akhter, Dr. Kamran Safdar",
    location: "Islamabad",
    date: "Oct 2025 – May 2026",
    link: { label: "Code", href: "https://github.com/eshal26/Thesis-Code-Xceptiontime" },
    bullets: [
      "Tested whether a deep classifier trained on resting-state EEG (Mumtaz HUSM dataset) relies on established depression biomarkers.",
      "Computed six biomarkers from the literature (frontal alpha asymmetry, alpha/beta/theta power, theta/beta ratio, inter-hemispheric coherence) using band-pass filtering and Welch spectral estimation.",
      "Used TCAV to find which biomarkers the model's internal representations encode, tested each against random-concept controls, and compared MDD and control subjects with two-sample *t*-tests.",
      "Reached **91.3% accuracy** under subject-independent 10-fold cross-validation, which prevents subject-identity leakage between folds.",
      "Adapted the pipeline to a 10-channel, 128 Hz consumer-grade setup (47% fewer channels) and reached **90.9% subject-level accuracy** on a held-out split.",
    ],
  },
  {
    kind: "Research",
    title: "Research Assistant: Multimodal Urdu Emotion Recognition",
    org: "Natural Language Processing Lab, PIEAS",
    location: "Islamabad",
    date: "Nov 2025 – Dec 2025",
    bullets: [
      "Built a multimodal transformer that combines XLM-R text encodings with wav2vec2 speech features to classify 5 emotions from paired Urdu text and audio.",
      "Compared late fusion, cross-modal attention and gated fusion. Gated fusion performed best.",
    ],
  },
  {
    kind: "Research",
    title: "Research Assistant: Leukemia Cell Classification",
    org: "PIEAS",
    location: "Islamabad",
    date: "May 2024 – Nov 2024",
    bullets: [
      "Benchmarked 5 pretrained and custom CNN architectures on classifying benign and malignant leukemia cells in microscopy images, reaching over 95% accuracy.",
    ],
  },
  {
    kind: "Teaching",
    title: "Section Leader, Probability for AI",
    org: "Stanford Code in Place",
    location: "Remote",
    date: "Oct 2026 – Nov 2026",
    bullets: [
      "Led weekly sessions for 12 students over 6 weeks, teaching the probability foundations of machine learning, including maximum likelihood estimation and neural networks, through interactive exercises.",
    ],
  },
  {
    kind: "Industry",
    title: "Associate AI Engineer",
    org: "Tkrupt",
    location: "Lahore",
    date: "Oct 2026 – present",
    bullets: ["Designing a SaaS platform that automates financial and management workflows for construction companies."],
  },
  {
    kind: "Industry",
    title: "Data Science Intern",
    org: "NAECO Blue GmbH",
    location: "Remote, Germany",
    date: "Aug 2025 – Sep 2025",
    bullets: [
      "Evaluated 4+ time-series approaches (LSTM, Transformer, transfer learning, classical ML) for wind and solar generation forecasting, reaching 0.85 R² and 5.7% NMAE.",
    ],
  },
];

export const education = {
  degree: "BS, Computer and Information Sciences",
  school: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
  detail: "CGPA 3.41/4.00 · Thesis: EEG-Based Depression Screening using Explainable AI",
  date: "2022 – 2026",
};

export const courses = [
  { title: "Computational Neuroscience: Neuronal Dynamics of Cognition", org: "EPFL (edX)", status: "In progress" },
  { title: "Introduction to Cognitive Psychology and Neuropsychology", org: "University of Cambridge (Coursera)", status: "In progress" },
];

export type Project = {
  title: string;
  kind: "Hackathon" | "Challenge" | "Open source";
  event: string;
  role?: string;
  date: string;
  description: string;
  href?: string;
  tags?: string[];
};

export const projects: Project[] = [
  {
    title: "Borderless",
    kind: "Challenge",
    event: "Future Health Digital Innovation Challenge",
    date: "Nov 2026",
    description:
      "A mental-health support platform for patients on waiting lists. A clinician designed its psychometric assessments and coping modules.",
    href: "https://github.com/tkrupt-llc/borderless",
    tags: ["Mental health", "Digital health"],
  },
  {
    title: "Loop for ADHD",
    kind: "Hackathon",
    event: "AssemblyAI Voice Agent Hackathon",
    role: "Team Lead",
    date: "Sep 2026",
    description:
      "A voice-first app that turns unstructured spoken brain-dumps into structured, actionable plans for people with ADHD.",
    href: "https://github.com/eshal26/Loop",
    tags: ["ADHD", "Speech AI"],
  },
  {
    title: "Hacktoberfest Hall of Fame",
    kind: "Open source",
    event: "Hacktoberfest 2023",
    date: "Oct 2023",
    description: "Featured in the Hacktoberfest Hall of Fame for contributions to GitHub's official open-source guide website.",
    href: "https://www.holopin.io/hacktoberfest2023/hall/@eshal26",
    tags: ["Open source"],
  },
];

export const skills: { label: string; items: string }[] = [
  { label: "EEG & signal processing", items: "MNE-Python, band-pass filtering, Welch spectral estimation, coherence" },
  { label: "Statistics", items: "Hypothesis testing, SciPy" },
  { label: "ML & interpretability", items: "PyTorch, TensorFlow/Keras, scikit-learn, Transformers, TCAV, Captum, SHAP" },
  { label: "Programming", items: "Python, NumPy, Pandas, SQL, C/C++" },
  { label: "Languages", items: "English (C1, IELTS 7.5), Urdu (native)" },
];
