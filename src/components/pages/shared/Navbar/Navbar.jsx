import {Link, NavLink} from "react-router";
import owner from "../../../../assets/react.svg";
import {use} from "react";
import { AuthContext } from "../../../../Provider/AuthContext";
import Swal from "sweetalert2";

// import { AuthContext } from "../../Provider/AuthProvider";
// import logo from '../../assets/knowledgeSharing.jpg'
export default function Navbar() {
   const {user, logOut} = use(AuthContext);
   console.log(user)
  const links = (
    <>
      <li>
        <NavLink to="/" className={({ isActive }) =>
          isActive
            ? "lg:text-yellow-500 lg:font-semibold text-black font-bold"
            : "lg:text-white lg:hover:text-yellow-400 text-black font-bold"
        }>Home</NavLink>
      </li>
      {/* <li>
        <NavLink to="/knowledges"> All Articles</NavLink>
      </li> */}
      { user && (
        <>
      <li>
        <NavLink to="/dashboard" className={({ isActive }) =>
          isActive
            ? "lg:text-yellow-500 lg:font-semibold text-black font-bold"
            : "lg:text-white lg:hover:text-yellow-400 text-black font-bold"
        }>Dashboard </NavLink>
      </li>
       <li>
        <NavLink to="/donations" className={({ isActive }) =>
          isActive
            ? "lg:text-yellow-500  text-black font-bold lg:font-semibold"
            : "lg:text-white lg:hover:text-yellow-400 text-black font-bold"
        }>All Donations </NavLink>
      </li>
      
      </>
      )}
</>
);
 

  // const userInfo = use(AuthContext);
  // console.log('nav', userInfo)

  // const handleLogOut = () => {
  //   console.log("user trying to LogOut");
  //   logOut()
  //     .then(() => {
  //       alert("You Logged Out successfully");
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };
const handleLogOut = () => {
  Swal.fire({
    title: 'Are you sure?',
    text: "You will be logged out!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, log out!'
  }).then((result) => {
    if (result.isConfirmed) {
      logOut()
        .then(() => {
          Swal.fire('Logged Out!', 'You have been logged out successfully.', 'success');
        })
        .catch((error) => {
          Swal.fire('Error', error.message || 'Something went wrong.', 'error');
        });
    }
  });
};

  return (
    <>
      <div className="navbar bg-[#1a1a1a]  shadow-sm px-4 lg:px-8  sticky top-0 left-0 w-full z-50 ">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost bg-white lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-base-100 rounded-box w-52"
            >
              {links}
              {user ? (
                <li><button onClick={handleLogOut} className='btn btn-sm'>Sign Out</button></li>
              ) : (
                <>
                  <li><Link to="/login" className="lg:text-white lg:hover:text-yellow-400 text-black font-bold">Login</Link></li>
                  <li><Link to="/register"  className="lg:text-white lg:hover:text-yellow-400 text-black font-bold">Register</Link></li>
                </>
              )}
            </ul>
          </div>
          <img src="https://i.ibb.co/1YKg3XcX/foodwaste2.png" alt="" className="rounded-full w-12 h-12"/>
          <a className="btn btn-ghost text-base lg:text-xl text-yellow-600">Reduce Food Waste</a>
        </div>
        <div className="navbar-center hidden lg:flex">
         <ul className="menu menu-horizontal px-1 font-semibold text-lg hidden lg:flex"> {links}</ul>

        </div>
        <div className="navbar-end">
          <div className="login-btn flex gap-5">

            <div className="navbar-end gap-5">
              {user ? (
              <>
                     <div className="dropdown dropdown-end  hidden lg:flex gap-6">
    
                
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar group relative">
    <div className="w-10 rounded-full ">
          <img
            alt="Tailwind CSS Navbar component"
            src={user.photoURL}
            />
             <span className="absolute hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 bottom-[-30px] left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10 ">
                {user?.displayName}
              </span>
        </div>

       </div>
      {/* <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
         <li>
        <NavLink to="/dashboard"className="  hidden lg:inline text-yellow-400 hover:text-white"> DashBoard</NavLink>
      </li> */}
     
     
        <button onClick={handleLogOut} className='btn'>Sign Out</button> 
      {/* </ul> */}
    </div>
    </>

               ) : ( 
                <>
                <Link className=" mr-4  hidden lg:inline text-yellow-400 hover:text-white" to="/login">Login</Link>
              
              <Link className="  hidden lg:inline text-yellow-400 hover:text-white" to="/register">Register</Link>
              </>
               )}
            </div>
          </div>
          {/* <input type="checkbox" value="black" className="toggle theme-controller" /> */}
        </div>
      </div>
    </>
  );
}