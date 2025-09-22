import { Link } from "react-router-dom";

const Navbar = ({ user, logout }) => {
  return (
    <nav className="bg-slate-800 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-green-400 text-xl">
        &lt;passOP/&gt;
      </Link>
      <div>
        {user ? (
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
