import { ArrowRight, Download, Mail, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import profile from "../assets/joy.jpg";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const skills = [
  {
    title: "Programming & Databases",
    tools: ["Python", "SQL", "PostgreSQL", "SQLite", "Git", "GitHub"],
  },
  {
    title: "Data Analytics",
    tools: ["Pandas", "NumPy", "Excel", "Power BI"],
  },
  {
    title: "Machine Learning",
    tools: ["Scikit-learn", "XGBoost", "Feature Engineering", "Model Evaluation"],
  },
  {
    title: "Visualization & Deployment",
    tools: ["Matplotlib", "Seaborn", "Streamlit", "Flask"],
  },
  {
  title: "Web Scraping & Automation",
  tools: ["Selenium", "Playwright", "Regex", "Web Scraping"],
  },
];

const experience = [
  {
    company: "Jowis Studio",
    role: "Internship",
    description: "Data analytics, digital analytics and SEO.",
  },
  {
    company: "The Hive Incubator",
    role: "Industrial Training",
    description: "Practical technology and project-based experience.",
  },
  {
    company: "JIT Solutions",
    role: "Internship",
    description: "Professional technology training and development.",
  },
  {
    company: "AI4Africa",
    role: "Community Manager",
    description: "Community engagement and AI project coordination.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}

      <section className="bg-gradient-to-br from-purple-50 via-white to-violet-100">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-purple-700 font-semibold tracking-wide mb-5">
              DATA SCIENCE · MACHINE LEARNING · APPLIED AI
            </p>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Hi, I'm{" "}
              <span className="text-purple-800">
                Joy Olubayode.
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mt-6 max-w-xl">
              I turn data into meaningful insights and develop
              machine learning solutions to address real-world
              challenges and support informed decision-making.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/projects"
                className="flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white px-6 py-3 rounded-lg font-medium transition"
              >
                Explore My Work
                <ArrowRight size={18} />
              </Link>

              <button
                disabled
                title="CV coming soon"
                className="flex items-center gap-2 border border-purple-800 text-purple-800 px-6 py-3 rounded-lg font-medium cursor-not-allowed"
              >
                <Download size={18} />
                Download CV
              </button>

            </div>

            <div className="flex gap-6 mt-8 text-gray-600 font-medium">

              <a
                href="https://github.com/Olubayodejoy"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple-800 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/joy-olubayode-9bb075332"
                target="_blank"
                rel="noreferrer"
                className="hover:text-purple-800 transition"
              >
                LinkedIn
              </a>

            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={profile}
              alt="Joy Olubayode"
              className="w-full max-w-96 aspect-square object-cover rounded-3xl shadow-xl border-8 border-white"
            />
          </div>

        </div>
      </section>

      {/* ABOUT ME */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-purple-700 font-semibold tracking-wider mb-3">
              GET TO KNOW ME
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Me
            </h2>

            <p className="text-gray-600 leading-relaxed mb-5">
              I am passionate about data science, machine learning
              and artificial intelligence, with a strong interest
              in transforming complex data into actionable insights.
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              My work spans exploratory data analysis, predictive
              modeling, business intelligence and applied research.
              I enjoy exploring how data and intelligent systems
              can address meaningful real-world challenges.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-purple-800 font-semibold hover:underline"
            >
              More About Me
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid sm:grid-cols-2 gap-4">

            {[
              ["Data Science", "Exploring and understanding data"],
              ["Machine Learning", "Developing predictive solutions"],
              ["Data Analytics", "Turning insights into decisions"],
              ["Research", "Investigating real-world challenges"],
            ].map(([title, description]) => (
              <div
                key={title}
                className="bg-purple-50 border border-purple-100 rounded-2xl p-6"
              >
                <h3 className="font-bold text-purple-800 mb-2">
                  {title}
                </h3>

                <p className="text-sm text-gray-600">
                  {description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}

      <section className="bg-gray-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="text-purple-700 font-semibold tracking-wider mb-3">
              MY TOOLKIT
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & Expertise
            </h2>

            <p className="text-gray-600">
              Technologies and analytical tools I work with.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {skills.map((skill) => (
              <div
                key={skill.title}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold text-purple-800 mb-5">
                  {skill.title}
                </h3>

                <div className="flex flex-wrap gap-2">

                  {skill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="bg-purple-50 text-purple-800 text-sm px-3 py-2 rounded-lg"
                    >
                      {tool}
                    </span>
                  ))}

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex flex-wrap justify-between items-end gap-5 mb-12">

          <div>
            <p className="text-purple-700 font-semibold tracking-wider mb-3">
              SELECTED WORK
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured Projects
            </h2>

            <p className="text-gray-600 max-w-2xl">
              Exploring real-world problems through machine
              learning, data analytics and business intelligence.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-purple-800 font-semibold hover:underline"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.slice(0, 5).map((project) => (
            
            <ProjectCard key={project.id} project={project} />
          ))}

        </div>

      </section>

      {/* PROFESSIONAL EXPERIENCE */}

      <section className="bg-gray-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-wrap justify-between items-end gap-5 mb-12">

            <div>
              <p className="text-purple-700 font-semibold tracking-wider mb-3">
                MY PROFESSIONAL JOURNEY
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Professional Experience
              </h2>

              <p className="text-gray-600 max-w-2xl">
                Practical experience gained through internships,
                professional training and community involvement.
              </p>
            </div>

            <Link
              to="/about#experience"
              className="inline-flex items-center gap-2 text-purple-800 font-semibold hover:underline"
            >
              View Experience
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {experience.map((item) => (
              <div
                key={item.company}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition"
              >
                <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                  <Briefcase size={24} className="text-purple-800" />
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {item.company}
                </h3>

                <p className="text-purple-700 text-sm font-semibold mb-3">
                  {item.role}
                </p>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="bg-gradient-to-br from-purple-900 to-violet-700 text-white py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="text-purple-200 font-semibold tracking-wider mb-3">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In Touch
          </h2>

          <p className="text-purple-100 leading-relaxed text-lg mb-10">
            I welcome opportunities for professional collaboration,
            research and meaningful conversations about data science
            and artificial intelligence.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <a
              href="mailto:jolubayode@gmail.com"
              className="inline-flex items-center gap-2 bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold hover:bg-purple-100 transition"
            >
              <Mail size={18} />
              Send an Email
            </a>

            <a
              href="https://github.com/Olubayodejoy"
              target="_blank"
              rel="noreferrer"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white/10 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/joy-olubayode-9bb075332"
              target="_blank"
              rel="noreferrer"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white/10 transition"
            >
              LinkedIn
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-gray-950 text-white py-10">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <div>
            <h3 className="font-bold text-xl">
              Joy Olubayode
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              Data Science · Machine Learning · Applied AI
            </p>
          </div>

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Joy Olubayode. All rights reserved.
          </p>

        </div>
      </footer>
    </>
  );
}