import { Mail, Code, Users } from "lucide-react";

export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20 text-center">

      <p className="text-purple-700 font-semibold mb-3">
        LET'S CONNECT
      </p>

      <h1 className="text-5xl font-bold mb-6">
        Get In Touch
      </h1>

      <p className="text-gray-600 text-lg mb-12">
        I welcome opportunities for professional collaboration,
        research, learning and meaningful conversations about
        data science and artificial intelligence.
      </p>

      <div className="grid md:grid-cols-3 gap-5">

        <a
          href="mailto:jolubayode@gmail.com"
          className="border border-gray-200 rounded-xl p-8 hover:bg-purple-50 transition"
        >
          <Mail size={28} className="mx-auto text-purple-700 mb-4" />

          <h3 className="font-semibold">Email</h3>

          <p className="text-sm text-gray-600 mt-2">
            jolubayode@gmail.com
          </p>
        </a>

        <a
          href="https://github.com/Olubayodejoy"
          target="_blank"
          rel="noreferrer"
          className="border border-gray-200 rounded-xl p-8 hover:bg-purple-50 transition"
        >
          <Code size={28} className="mx-auto text-purple-700 mb-4" />

          <h3 className="font-semibold">GitHub</h3>

          <p className="text-sm text-gray-600 mt-2">
            Explore my repositories
          </p>
        </a>

        <a
          href="https://www.linkedin.com/in/joy-olubayode-9bb075332"
          target="_blank"
          rel="noreferrer"
          className="border border-gray-200 rounded-xl p-8 hover:bg-purple-50 transition"
        >
          <Users size={28} className="mx-auto text-purple-700 mb-4" />

          <h3 className="font-semibold">LinkedIn</h3>

          <p className="text-sm text-gray-600 mt-2">
            Connect professionally
          </p>
        </a>

      </div>
    </section>
  );
}