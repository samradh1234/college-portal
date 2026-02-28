import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="bg-blue-600 dark:bg-gray-900 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold flex items-center gap-2">
        🎓 College Portal
      </div>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/admin" className="hover:text-gray-200">Admin</Link>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-white text-black dark:bg-gray-700 dark:text-white px-3 py-1 rounded"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;