import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Briefcase, GraduationCap } from "lucide-react";
import profile from "../assets/joy.jpg";

const skills = {
  "Programming & Databases": [
    "Python",
    "SQL",
    "SQLite",
    "Git",
    "GitHub",
  ],
  "Data Analytics": [
    "Pandas",
    "NumPy",
    "Excel",
    "Power BI",
  ],
  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "Feature Engineering",
    "Model Evaluation",
  ],
  "Visualization & Deployment": [
    "Matplotlib",
    "Seaborn",
    "Streamlit",
    "Flask",
  ],
};

const experience = [
  {
    company: "AI4Africa",
    role: "Community Manager",
    period: "2026",
    responsibilities: [
      "Coordinate community activities and engagement.",
      "Support communication and collaboration among AI project teams.",
      "Contribute to initiatives that promote artificial intelligence awareness and learning.",
    ],
  },
  {
    company: "Jowis Studio",
    role: "Internship",
    period: "2025",
    responsibilities: [
      "Worked on digital analytics and search engine optimization tasks.",
      "Explored data-driven approaches to website performance analysis.",
      "Contributed to technology-related projects and professional development activities.",
    ],
  },
  {
    company: "The Hive Incubator",
    role: "Industrial Training",
    period: "2025",
    responsibilities: [
      "Participated in practical technology training and project development.",
      "Developed technical and analytical skills through hands-on learning.",
    ],
  },
  {
    company: "JIT Solutions",
    role: "Internship",
    period: "August – November 2024",
    responsibilities: [
      "Participated in professional technology training.",
      "Developed practical technical and problem-solving skills.",
    ],
  },
  {
    company: "SITA",
    role: "Internship",
    period: "August – October 2023",
    responsibilities: [
      "Gained exposure to a professional technology working environment.",
      "Developed foundational technical and workplace skills.",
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

          <p className="text-gray-600 leading-relaxed mb-5">
            I am Joy Olubayode, a data science and machine learning
            enthusiast passionate about transforming complex data
            into meaningful insights and practical solutions.
          </p>

          <p className="text-gray-600 leading-relaxed mb-5">
            My work spans exploratory data analysis, statistical
            analysis, predictive modeling, business intelligence
            and applied artificial intelligence.
          </p>

          <p className="text-gray-600 leading-relaxed mb-5">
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
          Technical Skills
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
                <p key={tool} className="text-gray-700 mb-2">
                  {tool}
                </p>
              ))}

            </div>
          ))}

        </div>
      </div>

      {/* PROFESSIONAL EXPERIENCE */}

      <div id="experience" className="mt-24 scroll-mt-28">

        <p className="text-purple-700 font-semibold tracking-wider mb-3">
          MY PROFESSIONAL JOURNEY
        </p>

        <h2 className="text-4xl font-bold mb-4">
          Professional Experience
        </h2>

        <p className="text-gray-600 mb-10">
          My professional development through internships,
          industry exposure and community leadership.
        </p>

        <div className="relative border-l-2 border-purple-200 ml-4 md:ml-6">

          {experience.map((item) => (
            <div
              key={item.company}
              className="relative pl-8 pb-10"
            >

              <div className="absolute -left-5 top-0 bg-purple-800 rounded-full w-10 h-10 flex items-center justify-center">

                <Briefcase size={19} className="text-white" />

              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">

                <div className="flex flex-wrap justify-between items-start gap-3 mb-4">

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {item.company}
                    </h3>

                    <p className="text-purple-700 font-semibold mt-1">
                      {item.role}
                    </p>
                  </div>

                  <span className="bg-purple-50 text-purple-800 text-sm rounded-full px-4 py-2">
                    {item.period}
                  </span>

                </div>

                <ul className="list-disc pl-5 space-y-3 text-gray-600 leading-relaxed">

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

      <div className="mt-24">

        <p className="text-purple-700 font-semibold tracking-wider mb-3">
          ACADEMIC BACKGROUND
        </p>

        <h2 className="text-4xl font-bold mb-8">
          Education
        </h2>

        <div className="border-l-4 border-purple-700 bg-purple-50 p-8 rounded-r-2xl flex flex-col sm:flex-row gap-6">

          <div className="bg-purple-800 w-14 h-14 rounded-xl flex items-center justify-center shrink-0">

            <GraduationCap size={28} className="text-white" />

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