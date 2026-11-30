import { Link } from "react-router-dom";
import { Download } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="text-xl font-bold text-purple-800">
          Joy Olubayode
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link to="/">Home</Link>
          <Link to="/about">About Me</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/research">Research</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <button
          disabled
          title="CV coming soon"
          className="flex items-center gap-2 bg-purple-800 text-white px-4 py-2 rounded-lg cursor-not-allowed"
        >
          <Download size={16} />
          Download CV
        </button>

      </nav>
    </header>
  );
}

export default Navbar;