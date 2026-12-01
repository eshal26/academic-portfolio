// All site content lives here. Edit this file to update the website.

export const profile = {
  name: "Eshal Ali",
  citationName: "E. Ali", // highlighted in author lists
  affiliation: "BS Computer & Information Sciences",
  institution: "Pakistan Institute of Engineering and Applied Sciences",
  institutionShort: "PIEAS",
  institutionUrl: "https://www.pieas.edu.pk/",
  email: "eshalali68@gmail.com",
  github: "https://github.com/eshal26",
  linkedin: "https://www.linkedin.com/in/eshal-ali-653781253",
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv.pdf`,
  lastUpdated: "December 2026",
};

export type Publication = {
  key: string;
  title: string;
  authors: string[]; // the entry equal to profile.citationName is highlighted
  venue: string;
  venueShort: string;
  year: number;
  status?: string;
  links?: { label: string; href: string }[];
  bibtex?: string;
};

export const publications: { heading: string; items: Publication[] }[] = [
  {
    heading: "Conference papers",
    items: [
      {
        key: "nadeem2026fit",
        title:
          "Towards Interpretable Portable EEG Depression Screening: XceptionTimePlus Classification with TCAV-Based Biomarker Explanations",
        authors: ["H. A. S. Nadeem", "E. Ali", "N. Akhter"],
        venue: "International Conference on Frontiers of Information Technology (FIT), co-sponsored by IEEE",
        venueShort: "FIT 2026",
        year: 2026,
        status: "Accepted",
        links: [{ label: "Code", href: "https://github.com/eshal26/Thesis-Code-Xceptiontime" }],
        bibtex: `@inproceedings{nadeem2026interpretable,
  title     = {Towards Interpretable Portable {EEG} Depression Screening: {XceptionTimePlus} Classification with {TCAV}-Based Biomarker Explanations},
  author    = {Nadeem, H. A. S. and Ali, Eshal and Akhter, Naeem},
  booktitle = {International Conference on Frontiers of Information Technology (FIT)},
  year      = {2026},
  note      = {Accepted}
}`,
      },
    ],
  },
  {
    heading: "Manuscripts in preparation",
    items: [
      {
        key: "ali2026cav",
        title: "Concept Activation Vector Analysis for Deep EEG Classification of Major Depressive Disorder",
        authors: ["E. Ali", "H. A. S. Nadeem", "N. Akhter"],
        venue: "Extended journal version",
        venueShort: "Journal",
        year: 2026,
        status: "In preparation",
      },
    ],
  },
];

export type Entry = {
  title: string;
  org: string;
  orgDetail?: string;
  location?: string;
  date: string;
  link?: { label: string; href: string };
  bullets?: string[];
};

export const research: Entry[] = [
  {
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
    title: "Research Assistant: Leukemia Cell Classification",
    org: "PIEAS",
    location: "Islamabad",
    date: "May 2024 – Nov 2024",
    bullets: [
      "Benchmarked 5 pretrained and custom CNN architectures on classifying benign and malignant leukemia cells in microscopy images, reaching over 95% accuracy.",
    ],
  },
];

export const teaching: Entry[] = [
  {
    title: "Section Leader, Probability for AI",
    org: "Stanford Code in Place",
    location: "Remote",
    date: "Oct 2026 – Nov 2026",
    bullets: [
      "Led weekly sessions for 12 students over 6 weeks, teaching the probability foundations of machine learning, including maximum likelihood estimation and neural networks, through interactive exercises.",
    ],
  },
];

export const education: Entry[] = [
  {
    title: "BS, Computer and Information Sciences",
    org: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
    orgDetail: "CGPA 3.41/4.00 · Thesis: EEG-Based Depression Screening using Explainable AI",
    location: "Islamabad",
    date: "2022 – 2026",
  },
];

export const courses = [
  { title: "Computational Neuroscience: Neuronal Dynamics of Cognition", org: "EPFL (edX)", status: "In progress" },
  { title: "Introduction to Cognitive Psychology and Neuropsychology", org: "University of Cambridge (Coursera)", status: "In progress" },
];

export type Project = {
  title: string;
  kind: "Hackathon" | "Challenge" | "Open source" | "Project";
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

export const otherExperience: Entry[] = [
  {
    title: "Associate AI Engineer",
    org: "Tkrupt",
    location: "Lahore",
    date: "Oct 2026 – present",
    bullets: ["Designing a SaaS platform that automates financial and management workflows for construction companies."],
  },
  {
    title: "Data Science Intern",
    org: "NAECO Blue GmbH",
    location: "Remote, Germany",
    date: "Aug 2025 – Sep 2025",
    bullets: [
      "Evaluated 4+ time-series approaches (LSTM, Transformer, transfer learning, classical ML) for wind and solar generation forecasting, reaching 0.85 R² and 5.7% NMAE.",
    ],
  },
];

export const skills: { label: string; items: string }[] = [
  { label: "EEG & signal processing", items: "MNE-Python, band-pass filtering, Welch spectral estimation, coherence" },
  { label: "Statistics", items: "Hypothesis testing, SciPy" },
  { label: "ML & interpretability", items: "PyTorch, TensorFlow/Keras, scikit-learn, Transformers, TCAV, Captum, SHAP" },
  { label: "Programming", items: "Python, NumPy, Pandas, SQL, C/C++" },
  { label: "Languages", items: "English (C1, IELTS 7.5), Urdu (native)" },
];
