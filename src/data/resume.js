/**
 * src/data/resume.js
 * Master verified data for Md. Zeeshan Ahamad.
 * Strict factual content only.
 */

export const profile = {
  name: "Md. Zeeshan Ahamad",
  title: "Python Developer & Data Analytics Engineer",
  location: "Visakhapatnam, India",
  email: "zeeshanplacements@gmail.com",
  phone: "9398508443",
  linkedin: "https://linkedin.com/in/zeeshan-ahamad",
  github: "https://github.com/Shan-ahamad-3",
  resumeFile: "/resume.pdf", // Single confirmed resume file in /public
  photo: "/images/headshot.jpg", // Professional headshot — light background
  bio: "Computer Science graduate with hands-on experience building Python data pipelines, applying IQR outlier filtering, and developing responsive web applications. Experienced working in collaborative technical teams and leading volunteer event coordination."
};

export const education = [
  { 
    stage: "SSC", 
    school: "P.E.N. School, Visakhapatnam", 
    degree: "Secondary School Certificate (SSC)", 
    detail: "99% Aggregate", 
    year: "2021" 
  },
  { 
    stage: "Intermediate (MPC)", 
    school: "B.V.K. Junior College, Visakhapatnam", 
    degree: "Intermediate MPC", 
    detail: "62% Aggregate", 
    year: "2021–2023" 
  },
  { 
    stage: "B.Sc. Computer Science", 
    school: "Aditya Degree College, Visakhapatnam", 
    degree: "B.Sc. Computer Science", 
    detail: "80% Aggregate • 9.00 SGPA Final Sem", 
    year: "2023–2026", 
    isTerminus: true 
  }
];

export const experience = [
  {
    org: "Adhoc Network — Data Analytics Internship",
    period: "Dec 2025 - Mar 2026",
    summary: "Built Python data-cleaning workflows, applied interquartile range (IQR) outlier filtering, and analyzed patient appointment datasets using Pandas and Matplotlib.",
    blocks: {
      rawData: {
        title: "Cleaned Hospital Records Schema",
        records: "100K+ Records Processed",
        schema: [
          { field: "Appointment_ID", type: "VARCHAR(16)", note: "Primary tracking key" },
          { field: "Patient_Age", type: "INT", note: "Cleaned via IQR (0-105 range)" },
          { field: "Scheduled_Day", type: "DATETIME", note: "ISO 8601 normalized" },
          { field: "Waiting_Days", type: "INT", note: "Delta computation (>=0 filtered)" },
          { field: "Attendance_Status", type: "TINYINT(1)", note: "Binary classification target" }
        ]
      },
      stack: `import pandas as pd
import numpy as np

# Vectorized IQR Outlier Filtering Routine
q1, q3 = df['waiting_days'].quantile([0.25, 0.75])
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr

df_clean = df[
    (df['waiting_days'] >= lower) &
    (df['waiting_days'] <= upper)
].copy()

df_clean['lead_time_bucket'] = pd.cut(
    df_clean['waiting_days'],
    bins=[0, 3, 7, 14, 30, np.inf]
)`,
      results: {
        headline: "IQR Outlier Filtering & Lead-Time Analysis",
        metrics: [
          { label: "Volume Cleaned", value: "100K+ Records" },
          { label: "Outliers Filtered", value: "4.8% via IQR" },
          { label: "Execution Time", value: "< 1.4s Vectorized" }
        ],
        takeaway: "Isolated wait-time correlations against appointment no-shows, uncovering a 28% drop in patient attendance for lead times exceeding 14 calendar days."
      }
    }
  }
];

export const webProject = {
  title: "Zeeshan Restaurant Website",
  context: "Responsive Web Application",
  description: "Responsive restaurant website built with HTML5, CSS3, and JavaScript—featuring responsive navigation, interactive menu sections, table reservation flows, and a mobile-first layout.",
  tech: ["HTML5", "CSS3", "JavaScript"],
  liveUrl: "https://zeeshan-resto.vercel.app",
  repoUrl: "https://github.com/Shan-ahamad-3/Resto-repo"
};

export const skills = {
  "Python & Data Engineering": [
    { name: "Python", level: "Intermediate" },
    { name: "Pandas", level: "Intermediate" },
    { name: "NumPy", level: "Intermediate" },
    { name: "Matplotlib", level: "Intermediate" },
    { name: "ETL & IQR Scrubbing", level: "Intermediate" }
  ],
  "Databases & Analytics": [
    { name: "SQL (Relational Queries)", level: "Intermediate" },
    { name: "Exploratory Data Analysis", level: "Intermediate" },
    { name: "Data Validation", level: "Intermediate" },
    { name: "Statistical Distributions", level: "Basic" }
  ],
  "Web Fundamentals": [
    { name: "HTML5 Semantic Architecture", level: "Intermediate" },
    { name: "Tailwind CSS & Utility Styling", level: "Intermediate" },
    { name: "Modern JavaScript (ES6+)", level: "Intermediate" },
    { name: "Responsive Web Design", level: "Intermediate" }
  ],
  "Developer Tools & Infrastructure": [
    { name: "Git & GitHub Version Control", level: "Intermediate" },
    { name: "VS Code & Debugging Tooling", level: "Intermediate" },
    { name: "OSI Model & Networking Concepts", level: "Basic" },
    { name: "Windows Environment & System Diagnostics", level: "Intermediate" }
  ]
};

export const certifications = [
  { name: "Python Essentials 2", issuer: "Cisco Networking Academy" },
  { name: "Python for Data Science", issuer: "Infosys Springboard" },
  { name: "Essentials of Generative AI", issuer: "Microsoft & DigiSaksham" }
];

export const volunteering = {
  org: "Vizag Volunteers",
  role: "Volunteer Team Lead",
  period: "Oct 2024 - Present",
  metrics: [
    { label: "Volunteers Led", value: "20+" },
    { label: "Attendees Coordinated", value: "1,000+" },
    { label: "Events", value: "Vizag Navy Marathon, Yogandhra" }
  ],
  description: "Led a team of 20+ volunteers at major public events in Visakhapatnam, handling attendee guidance, logistics, and on-site coordination."
};

export const pursuits = [
  { 
    direction: "Northwest",
    shortDir: "NW",
    name: "Chess", 
    image: "/images/pursuits/chess.jpg", 
    tagline: "District-Level Player",
    context: "I love playing chess—whether it's a slow, thoughtful game over the board or a quick online match between tasks. I've played in district-level tournaments too, and I'm always open for a good game if you play." 
  },
  { 
    direction: "Northeast",
    shortDir: "NE",
    name: "Karate", 
    image: "/images/pursuits/karate.jpg", 
    tagline: "National-Level Brown Belt",
    context: "I've trained in karate up to a national-level brown belt, which helps me stay active and maintain my composure." 
  },
  { 
    direction: "Southwest",
    shortDir: "SW",
    name: "Badminton", 
    image: "/images/pursuits/badminton.jpg", 
    tagline: "Singles & Doubles",
    context: "Nothing beats a good game of badminton with friends after hours in front of a screen. Always up for a lively singles or doubles rally." 
  },
  { 
    direction: "Southeast",
    shortDir: "SE",
    name: "Reading & Poetry", 
    image: "/images/pursuits/literature.jpg", 
    tagline: "Books & Verse",
    context: "When things slow down, I enjoy reading good non-fiction and poetry—especially Mary Oliver and Rupi Kaur—and occasionally writing quiet verses of my own in English and Hindi." 
  }
];
