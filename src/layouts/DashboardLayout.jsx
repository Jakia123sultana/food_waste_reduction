
import {NavLink, Outlet} from "react-router";

import {
  FaUser,
  FaPlus,
  FaHeart,
  FaStar,
  FaMoneyBillAlt,
  FaUserShield,
  FaUserCog,
  FaUtensils,
  FaList,
  FaUsersCog,
  FaClipboardList,
  FaChartBar,
  FaHome,
  FaBars,
  FaTimes
} from "react-icons/fa";
import {MdRequestPage} from "react-icons/md";
import useUserRole from "../hooks/useUserRole";
import useAuth from "../hooks/useAuth";
import { useState } from "react";

export default function DashboardLayout() {
  const {role, roleLoading} = useUserRole();
  const {user} = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarTitle = roleLoading
    ? "Dashboard"
    : role === "admin"
    ? "Admin Dashboard"
    : role === "restaurant"
    ? "Restaurant Dashboard"
    : role === "charity"
    ? "Charity Dashboard"
    : "User Dashboard";
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  return (
    <div className="flex min-h-screen ">
      {/* ✅ Top Header for Small Screens */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-yellow-600 text-white flex items-center justify-between px-4 py-3 shadow z-30">
        <div className="flex items-center gap-2">
          <button onClick={toggleSidebar}>
            {isSidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
          <h1 className="text-lg font-semibold">{sidebarTitle}</h1>
        </div>
      </header>

      {/* Sidebar */}
{/* <aside
  className={`fixed lg:static top-16 lg:top-0 left-0 h-[calc(100%-4rem)] lg:h-screen z-40 transform ${
    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
  } lg:translate-x-0 transition-transform duration-300 ease-in-out bg-[#1a1a1a] w-64 text-white p-4`}
> */}
<aside
  className={`fixed lg:static top-16 lg:top-0 left-0  h-screen-full overflow-y-auto z-40 transform ${
    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
  } lg:translate-x-0 transition-transform duration-300 ease-in-out bg-[#1a1a1a] w-64 text-white p-4`}
>
 

          <div className="flex items-center space-x-2 mb-6 gap-4">
          <img src="https://i.ibb.co/1YKg3XcX/foodwaste2.png" alt="Site Logo" className="w-12 h-12 rounded-full" />
          <span className="text-xl font-bold text-yellow-500">Food Waste Reduce</span>
        </div>
          <NavLink to="/" className="flex items-center space-x-2 mb-6">
      
            <FaHome className="text-yellow-500" />
        <span>Home</span>
        </NavLink>

        <h3 className="text-xl font-bold mb-4">{sidebarTitle}</h3>

        <nav className="flex flex-col gap-2">

        
                    {!roleLoading && role === "user" && (
            <>
          {/* Common User Routes */}
          <NavLink
            to="profile"
            className="flex items-center gap-2"
            activeClassName="text-green-700 font-bold"
          >
            <FaUser className="text-yellow-500"/> My Profile
          </NavLink>
          <NavLink to="request-charity" className="flex items-center gap-2">
            <MdRequestPage className="text-yellow-500"/> Request Charity Role
          </NavLink>
          <NavLink to="favorites" className="flex items-center gap-2">
            <FaHeart className="text-yellow-500"/> Favorites
          </NavLink>
          <NavLink to="reviews" className="flex items-center gap-2">
            <FaStar className="text-yellow-500" /> My Reviews
          </NavLink>
          <NavLink to="transactions" className="flex items-center gap-2">
            <FaMoneyBillAlt className="text-yellow-500" /> Transaction History
          </NavLink>
          </>)}

           {/* Admin Only Routes */}
          {!roleLoading && role === "charity" && (
            <>
              <hr className="my-2" />
              <h4 className="text-sm font-semibold text-white">
                Charity Panel
              </h4>
              <NavLink to="charity-profile" className="flex items-center gap-2">
                <FaUserCog className="text-yellow-500" /> Charity Profile
              </NavLink>
              <NavLink
                to="request-donation"
                className="flex items-center gap-2"
              >
                <FaUtensils className="text-yellow-500"/> Request Donations
              </NavLink>
              <NavLink to="my-pickups" className="flex items-center gap-2">
                <FaUsersCog className="text-yellow-500"/> My PickUps
              </NavLink>
              <NavLink to="received-donations" className="flex items-center gap-2">
  <FaStar className="text-yellow-500" /> Received Donations
</NavLink>
              <NavLink to="transactionhistory" className="flex items-center gap-2">
  <FaUserShield className="text-yellow-500"/> Transaction History
</NavLink>

              {/* Add more admin links here as needed */}
            </>
          )}

          {/* Admin Only Routes */}
          {!roleLoading && role === "admin" && (
            <>
              <hr className="my-2" />
              <h4 className="text-lg font-semibold text-white">
                Admin Panel
              </h4>
              <NavLink to="admin-profile" className="flex items-center gap-2">
                <FaUserCog  className="text-yellow-500" /> Admin Profile
              </NavLink>
              <NavLink
                to="manage-donations"
                className="flex items-center gap-2"
              >
                <FaUtensils className="text-yellow-500"/> Manage Donations
              </NavLink>
              <NavLink to="manage-users" className="flex items-center gap-2">
                <FaUsersCog className="text-yellow-500"/> Manage Users
              </NavLink>
              <NavLink to="feature-donations" className="flex items-center gap-2">
  <FaStar className="text-yellow-500" /> Feature Donations
</NavLink>
              <NavLink to="manage-role-requests" className="flex items-center gap-2">
  <FaUserShield className="text-yellow-500"/> Manage Role Requests
</NavLink>

              <NavLink to="managerequests" className="flex items-center gap-2">
                <FaUserShield className="text-yellow-500"/> Manage Requests
              </NavLink>
              {/* Add more admin links here as needed */}
            </>
          )}

           {!roleLoading && role === "restaurant" && (
            <>
              <hr className="my-2" />
              <NavLink to="restaurant-profile" className="flex items-center gap-2">
                <FaUserCog className="text-yellow-500"/> Restaurant Profile
              </NavLink>
              <NavLink to="add-donation" className="flex items-center gap-2">
                <FaPlus className="text-yellow-500"/> Add Donation
              </NavLink>
              <NavLink to="my-donations" className="flex items-center gap-2">
                <FaList className="text-yellow-500"/> My Donations
              </NavLink>
              <NavLink to="requested-donations" className="flex items-center gap-2">
                <FaClipboardList className="text-yellow-500"/> Requested Donations
              </NavLink>
              <NavLink to="donation-statistics" className="flex items-center gap-2">
  <FaChartBar className="text-yellow-500" /> Donation Statistics
</NavLink>

            </>
          )}
        </nav>
      </aside>

      <main className="flex-1 pt-16 lg:pt-6 p-4 bg-gray-50 overflow-auto">

        <h1 className="text-2xl font-bold text-yellow-700 m-6">Welcome to dashboard {user.displayName}</h1>
  <Outlet />
</main>

    </div>
  );
}




