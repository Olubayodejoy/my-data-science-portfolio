import { BookOpen, FlaskConical } from "lucide-react";

const interests = [
  "Applied Machine Learning",
  "Explainable AI",
  "Predictive Analytics",
  "Artificial Intelligence",
  "Algorithmic Transparency",
  "Data-Driven Decision Making",
];

const ongoingResearch = [
  {
    title: "Currency Market Fragmentation and Inflation in Nigeria",
    description:
      "Investigating the relationship between geographical variations in unofficial exchange rates and inflation dynamics in Nigeria.",
    tools: ["Python", "Pandas", "Statistical Analysis", "Time Series"],
  },
  {
    title: "Nigerian Food Price Intelligence and Forecasting",
    description:
      "Exploring food price trends, regional variations and forecasting approaches to better understand food affordability in Nigeria.",
    tools: ["Python", "Pandas", "Exploratory Data Analysis", "Forecasting"],
  },
];

export default function Research() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">

      {/* INTRODUCTION */}

      <p className="text-purple-700 font-semibold tracking-wider mb-3">
        EXPLORATION & DISCOVERY
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mb-5">
        Research
      </h1>

      <p className="text-gray-600 max-w-3xl leading-relaxed">
        My research interests focus on applying machine learning,
        statistical methods and data-driven approaches to understand
        complex problems and develop meaningful real-world solutions.
      </p>

      {/* RESEARCH INTERESTS */}

      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-5">
          Research Interests
        </h2>

        <div className="flex flex-wrap gap-3">

          {interests.map((interest) => (
            <span
              key={interest}
              className="border border-purple-100 bg-purple-50 text-purple-800 rounded-full px-4 py-2 text-sm font-medium"
            >
              {interest}
            </span>
          ))}

        </div>
      </div>

      {/* COMPLETED RESEARCH */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Completed Research
        </h2>

        <article className="border border-gray-200 rounded-2xl bg-white p-6 md:p-8 shadow-sm">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-5">

            <div className="flex items-center gap-2 text-purple-800 font-semibold text-sm">

              <BookOpen size={20} />

              Undergraduate Research · 2026

            </div>

            <span className="bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              Completed
            </span>

          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Effect of Fashion-Based E-Commerce on Local Consumers:
            A Case Study of Jumia
          </h3>

          <p className="text-sm text-purple-700 font-medium mb-2">
            Elizade University · Fashion Informatics
          </p>

          <p className="text-sm text-gray-500 mb-5">
            Supervisor: Mr. Olusola Babalola
          </p>

          {/* RESEARCH OVERVIEW */}

          <h4 className="font-bold text-gray-900 mb-2">
            Research Overview
          </h4>

          <p className="text-gray-600 leading-relaxed mb-6">
            This study investigates the relationship between local
            consumer expectations and the presentation of fashion
            products on Jumia Nigeria, focusing on affordability,
            product visibility, cultural representation and
            pricing patterns.
          </p>

          {/* METHODOLOGY */}

          <h4 className="font-bold text-gray-900 mb-3">
            Methodology
          </h4>

          <ul className="list-disc pl-5 text-sm text-gray-600 leading-relaxed space-y-1 mb-6">

            <li>
              Surveyed 220 respondents to investigate consumer
              shopping preferences and expectations.
            </li>

            <li>
              Automated the collection of fashion product information
              using Python and Selenium.
            </li>

            <li>
              Cleaned and classified collected data using Pandas
              and regular expressions.
            </li>

            <li>
              Conducted exploratory analysis of product pricing,
              cultural representation and storefront positioning.
            </li>

          </ul>

          {/* KEY FINDINGS */}

          <h4 className="font-bold text-gray-900 mb-4">
            Selected Findings
          </h4>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

            <div className="bg-purple-50 rounded-xl p-5">

              <p className="text-3xl text-purple-800 font-bold">
                220
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Survey respondents.
              </p>

            </div>

            <div className="bg-purple-50 rounded-xl p-5">

              <p className="text-3xl text-purple-800 font-bold">
                407
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Fashion items identified within the ₦5,000
                affordability threshold.
              </p>

            </div>

            <div className="bg-purple-50 rounded-xl p-5">

              <p className="text-3xl text-purple-800 font-bold">
                1.6%
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Traditional Nigerian fashion among culturally
                classified products.
              </p>

            </div>

            <div className="bg-purple-50 rounded-xl p-5">

              <p className="text-3xl text-purple-800 font-bold">
                98.4%
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Global or Western fashion among culturally
                classified products.
              </p>

            </div>

          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            The research also identified differences in pricing
            across gender categories and variations associated
            with product placement and collection times. These
            observations highlight opportunities for improved
            affordability, cultural representation and transparency
            in e-commerce platforms.
          </p>

          {/* TECHNOLOGIES */}

          <div className="flex flex-wrap gap-2 mb-5">

            {[
              "Python",
              "Selenium",
              "Pandas",
              "Regular Expressions",
              "Survey Analysis",
              "Matplotlib",
              "Data Visualization",
            ].map((tool) => (
              <span
                key={tool}
                className="text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg"
              >
                {tool}
              </span>
            ))}

          </div>

          {/* RESEARCH PDF */}

          <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">

            <p className="text-sm text-gray-500">
              Undergraduate thesis · August 2026
            </p>

            <a
              href="/documents/Fashion_Ecommerce_Research_Summary.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white px-5 py-3 rounded-lg text-sm font-semibold transition"
            >
              <BookOpen size={18} />
              View Research Report (PDF)
            </a>

          </div>

        </article>

      </div>

      {/* ONGOING RESEARCH */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-4">
          Ongoing Research
        </h2>

        <p className="text-gray-600 mb-6">
          Independent investigations currently in development.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {ongoingResearch.map((research) => (
            <article
              key={research.title}
              className="border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-md transition"
            >

              <div className="flex justify-between items-center mb-4">

                <div className="bg-purple-100 p-3 rounded-xl">
                  <FlaskConical size={24} className="text-purple-800" />
                </div>

                <span className="bg-amber-50 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
                  In Progress
                </span>

              </div>

              <h3 className="text-xl font-bold mb-3">
                {research.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {research.description}
              </p>

              <div className="flex flex-wrap gap-2">

                {research.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs bg-purple-50 text-purple-800 px-3 py-1 rounded-full"
                  >
                    {tool}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}