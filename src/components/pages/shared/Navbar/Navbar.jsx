 import { Link, NavLink } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../../../../Provider/AuthContext";
import Swal from "sweetalert2";

export default function Navbar() {
  const { user, logOut } = useContext(AuthContext);

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "lg:text-yellow-500 text-black"
              : "lg:text-white lg:hover:text-yellow-400 text-black"
          }
        >
          Home
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "lg:text-yellow-500 text-black"
                  : "lg:text-white lg:hover:text-yellow-400 text-black"
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/donations"
              className={({ isActive }) =>
                isActive
                  ? "lg:text-yellow-500 text-black"
                  : "lg:text-white lg:hover:text-yellow-400 text-black"
              }
            >
              All Donations
            </NavLink>
          </li>
        </>
      )}
      <li>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "lg:text-yellow-500 text-black"
              : "lg:text-white lg:hover:text-yellow-400 text-black"
          }
        >
          Contact Us 
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/aboutus"
          className={({ isActive }) =>
            isActive
              ? "lg:text-yellow-500 text-black"
              : "lg:text-white lg:hover:text-yellow-400 text-black"
          }
        >
          About Us 
        </NavLink>
      </li>
    </>
  );

  const handleLogOut = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, log out!",
    }).then((result) => {
      if (result.isConfirmed) {
        logOut()
          .then(() => {
            Swal.fire(
              "Logged Out!",
              "You have been logged out successfully.",
              "success"
            );
          })
          .catch((error) => {
            Swal.fire("Error", error.message || "Something went wrong.", "error");
          });
      }
    });
  };

  return (
    <div className="navbar bg-[#1a1a1a] shadow-sm px-4 lg:px-8 sticky top-0 left-0 w-full z-50 flex justify-between font-sans">
      
      {/* LEFT PART - Logo / Brand */}
      <div className="flex items-center gap-3">
        <img
          src="https://i.ibb.co/1YKg3XcX/foodwaste2.png"
          alt="Logo"
          className="rounded-full w-12 h-12"
        />
        <Link className="text-base lg:text-xl text-yellow-600">
          Reduce Food Waste
        </Link>
      </div>

      {/* RIGHT PART - Navigation + User */}
      <div className="flex items-center gap-6 pl-4 pr-4">
        {/* Desktop links */}
        <ul className="menu menu-horizontal px-1 text-lg hidden lg:flex">
          {links}
        </ul>

        {/* Mobile dropdown */}
<div className="relative dropdown lg:hidden">
  <div
    tabIndex={0}
    className="btn btn-ghost bg-white dark:bg-white text-gray-800 dark:text-gray-800"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 6h16M4 12h8m-8 6h16"
      />
    </svg>
  </div>

  <ul
    tabIndex={0}
    className="menu menu-sm dropdown-content absolute right-0 mt-2 z-50 p-2 shadow-lg bg-white dark:bg-gray-800 rounded-lg w-48"
  >
    {links}
    {user ? (
      <li>
        <button
          onClick={handleLogOut}
          className="btn btn-sm w-full text-black dark:text-white bg-white dark:bg-gray-700"
        >
          Sign Out
        </button>
      </li>
    ) : (
      <>
        <li>
          <Link
            to="/login"
            className="text-black dark:text-white w-full block px-2 py-1"
          >
            Login
          </Link>
        </li>
        <li>
          <Link
            to="/register"
            className="text-black dark:text-white w-full block px-2 py-1"
          >
            Register
          </Link>
        </li>
      </>
    )}
  </ul>
</div>



        {/* User Avatar + Sign Out */}
        {user && (
          <div className="dropdown dropdown-end hidden lg:flex items-center gap-3">
            <div tabIndex={0} className="btn btn-ghost btn-circle avatar group relative">
              <div className="w-10 rounded-full">
                <img alt={user.displayName} src={user.photoURL} />
                <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 bottom-[-30px] left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                  {user.displayName}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogOut}
              className="text-white border-2 border-yellow-600 px-6 py-1 rounded-xl"
            >
              Sign Out
            </button>
          </div>
        )}

        {!user && (
          <div className="hidden lg:flex gap-4">
            <Link className="text-white bg-yellow-600 px-8 py-1 rounded-xl" to="/login">
              Login
            </Link>
            <Link className="text-white border-2 border-yellow-600 px-8 py-1 rounded-xl" to="/register">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}  