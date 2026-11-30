import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Briefcase, GraduationCap } from "lucide-react";
import profile from "../assets/joy1.jpg";

const skills = {
  "Programming & Databases": [
    "Python",
    "SQL",
    "PostgreSQL",
    "SQLite",
    "Git",
    "GitHub",
  ],

  "Data Analytics": [
    "Pandas",
    "NumPy",
    "Excel",
    "Power BI",
    "Exploratory Data Analysis",
    "Statistical Analysis",
  ],

  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "Feature Engineering",
    "Model Evaluation",
    "Supervised Learning",
    "Unsupervised Learning",
  ],

  "Visualization & Deployment": [
    "Matplotlib",
    "Seaborn",
    "Streamlit",
    "Flask",
  ],
  "Web Scraping & Automation": [
  "Selenium",
  "Playwright",
  "Regular Expressions (Regex)",
  "Web Scraping",
  ],
};

const experience = [
  {
    company: "AI4Africa",
    role: "Community Manager",
    period: "2026",
    responsibilities: [
      "Coordinate community activities, meetings and engagement initiatives.",
      "Facilitate communication and collaboration among AI research and project teams.",
      "Coordinate project presentation schedules and monitor team progress.",
      "Support initiatives that promote artificial intelligence education and collaboration.",
    ],
  },

  {
    company: "AI4Africa",
    role: "Social Media Team Lead",
    period: "2026",
    responsibilities: [
      "Coordinated social media content and research spotlight initiatives.",
      "Developed educational content highlighting artificial intelligence research.",
      "Supported community awareness and engagement through digital communication.",
    ],
  },

  {
    company: "Jowis Studio",
    role: "Data Science Intern",
    location: "Akure, Nigeria",
    period: "2025",
    responsibilities: [
      "Developed end-to-end predictive healthcare applications using Python, Scikit-learn and Streamlit.",
      "Built and evaluated classification models for healthcare risk prediction.",
      "Developed a loan eligibility prediction application using ensemble learning and feature engineering.",
      "Implemented data pipelines for ingestion, cleaning, exploratory analysis and model development.",
      "Conducted model evaluation using precision, recall, F1-score and ROC-AUC.",
      "Communicated analytical findings through visualizations, technical documentation and reports.",
    ],
  },

  {
    company: "Jowis Studio",
    role: "SEO & Digital Marketing Intern",
    location: "Akure, Nigeria",
    period: "2025",
    responsibilities: [
      "Conducted SEO audits for Jowis Studio and Alles Charis websites, achieving technical audit scores of 100/100 and 94/100.",
      "Implemented on-page and technical SEO improvements, including metadata, robots.txt, website performance and mobile responsiveness.",
      "Performed keyword research, content optimization and internal linking analysis.",
      "Created digital content using CapCut to support brand awareness and engagement.",
      "Used Google Analytics and Google Search Console to monitor website performance and identify optimization opportunities.",
    ],
  },

  {
    company: "The Hive Incubator",
    role: "IT Support Intern",
    location: "Akure, Nigeria",
    period: "2025",
    responsibilities: [
      "Provided technical support to staff and startups, troubleshooting hardware, software and network issues.",
      "Assisted with user accounts, email systems and office productivity applications.",
      "Supported technical setup for workshops, meetings and startup demonstrations.",
      "Performed basic system maintenance, software updates and device inventory tracking.",
      "Resolved technical issues to support smooth daily operations.",
    ],
  },

  {
    company: "JIT Solutions",
    role: "Data Science & Machine Learning Intern",
    location: "Nigeria",
    period: "2024",
    responsibilities: [
      "Applied supervised and unsupervised machine learning techniques to real-world datasets.",
      "Developed regression, classification and clustering models.",
      "Performed data cleaning, preprocessing and exploratory data analysis.",
      "Conducted feature engineering using Pandas and NumPy.",
      "Created visualizations with Matplotlib and Seaborn to communicate analytical findings.",
      "Completed training in data science and machine learning workflows.",
    ],
  },

  {
    company: "SITA",
    role: "Intern",
    period: "August – October 2023",
    responsibilities: [
      "Gained practical exposure to a professional technology environment.",
      "Developed foundational technical and problem-solving skills.",
      "Participated in workplace learning and professional development activities.",
    ],
  },
];

export default function About() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">

      {/* ABOUT ME */}

      <div className="grid md:grid-cols-2 gap-12 items-center">

        <img
          src={profile}
          alt="Joy Olubayode"
          className="w-full max-w-sm aspect-square rounded-3xl object-cover mx-auto shadow-lg"
        />

        <div>

          <p className="text-purple-700 font-semibold tracking-wider mb-3">
            GET TO KNOW ME
          </p>

          <h1 className="text-5xl font-bold mb-6">
            About <span className="text-purple-800">Me</span>
          </h1>

          <p className="text-gray-600 leading-relaxed mb-4">
            I am Joy Olubayode, a data science and machine learning
            enthusiast passionate about transforming complex data
            into meaningful insights and practical solutions.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            My work spans exploratory data analysis, statistical
            analysis, predictive modeling, business intelligence
            and applied artificial intelligence.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            Through academic projects, internships and independent
            learning, I have developed practical experience working
            with data, building machine learning models and
            communicating analytical findings.
          </p>

          <p className="text-gray-600 leading-relaxed">
            My long-term interests lie in advanced machine learning
            research, artificial intelligence and academia. I am
            committed to continuous learning and contributing to
            research that creates meaningful real-world impact.
          </p>

        </div>
      </div>

      {/* TECHNICAL SKILLS */}

      <div className="mt-20">

        <p className="text-purple-700 font-semibold tracking-wider mb-3">
          MY TOOLKIT
        </p>

        <h2 className="text-4xl font-bold mb-8">
          Skills & Expertise
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {Object.entries(skills).map(([category, tools]) => (
            <div
              key={category}
              className="border border-purple-100 bg-purple-50 rounded-xl p-6"
            >

              <h3 className="font-bold text-purple-800 mb-4">
                {category}
              </h3>

              {tools.map((tool) => (
                <p
                  key={tool}
                  className="text-sm text-gray-700 mb-2"
                >
                  {tool}
                </p>
              ))}

            </div>
          ))}

        </div>
      </div>

      {/* PROFESSIONAL EXPERIENCE */}

      <div id="experience" className="mt-20 scroll-mt-28">

        <p className="text-purple-700 font-semibold tracking-wider mb-3">
          MY PROFESSIONAL JOURNEY
        </p>

        <h2 className="text-4xl font-bold mb-4">
          Professional Experience
        </h2>

        <p className="text-gray-600 mb-8">
          Practical experience across data science, machine
          learning, digital analytics, technology and community
          leadership.
        </p>

        <div className="relative border-l-2 border-purple-200 ml-4 md:ml-6">

          {experience.map((item) => (
            <div
              key={`${item.company}-${item.role}`}
              className="relative pl-7 pb-6"
            >

              <div className="absolute -left-4 top-0 bg-purple-800 rounded-full w-8 h-8 flex items-center justify-center">

                <Briefcase size={16} className="text-white" />

              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition">

                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">

                  <div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {item.company}
                    </h3>

                    <p className="text-purple-700 font-semibold text-base mt-1">
                      {item.role}
                    </p>

                    {item.location && (
                      <p className="text-sm text-gray-500 mt-1">
                        {item.location}
                      </p>
                    )}

                  </div>

                  <span className="bg-purple-50 text-purple-800 text-xs font-medium rounded-full px-3 py-1.5">
                    {item.period}
                  </span>

                </div>

                <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 leading-relaxed marker:text-purple-600">

                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>
                      {responsibility}
                    </li>
                  ))}

                </ul>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* EDUCATION */}

      <div className="mt-16">

        <p className="text-purple-700 font-semibold tracking-wider mb-3">
          ACADEMIC BACKGROUND
        </p>

        <h2 className="text-4xl font-bold mb-8">
          Education
        </h2>

        <div className="border-l-4 border-purple-700 bg-purple-50 p-6 rounded-r-2xl flex flex-col sm:flex-row gap-5">

          <div className="bg-purple-800 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">

            <GraduationCap size={26} className="text-white" />

          </div>

          <div>

            <h3 className="text-xl font-bold">
              Bachelor of Science (B.Sc.) in Computer Science
            </h3>

            <p className="text-gray-600 mt-2">
              Elizade University, Nigeria
            </p>

            <p className="text-gray-500 mt-1">
              2022–2026
            </p>

          </div>

        </div>
      </div>

    </section>
  );
}