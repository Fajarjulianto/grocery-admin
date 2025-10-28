import { FaSignOutAlt } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-gray-800 shadow-sm h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div />
      <div className="flex items-center gap-4">
        <span className="text-white">Hi! Admin</span>
        <button className="bg-gray-800 border border-gray-300 rounded-md px-4 py-2 text-sm font-medium text-white hover:bg-red-400 flex items-center gap-2">
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
