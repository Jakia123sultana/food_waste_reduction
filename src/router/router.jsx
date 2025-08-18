import { createBrowserRouter } from "react-router";
import RootLayout from "../components/pages/shared/Navbar/layouts/RootLayout";
import Home from "../components/pages/Home/Home/Home";
import Login from "../Authentication/Login/Login";
import Register from "../Authentication/Login/Register/Register";
import SocialLogin from "../Authentication/Login/SocialLogin/SocialLogin";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import MyProfile from "../Dashboard/MyComponent/Myprofile";
import RequestCharityRole from "../Dashboard/MyComponent/RequestCharityRole";
import Favorites from "../Dashboard/MyComponent/Favorites";
import MyReviews from "../Dashboard/MyComponent/MyReviews";
import TransactionHistory from "../Dashboard/MyComponent/TransactionHistory";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import RequestCharityWrapper from "../Dashboard/MyComponent/RequestCharityWrapper";
import MakeAdmin from "../Dashboard/Admin/MakeAdmin";
import AdminRoute from "../components/PrivateRoute/AdminRoute";
import AdminProfile from "../Dashboard/Admin/AdminProfile";
import ManageDonations from "../Dashboard/Admin/ManageDonations";
import ManageUsers from "../Dashboard/Admin/ManageUser";
import ManageRoleRequests from "../Dashboard/Admin/ManageRoleRequests";
import RestaurantProfile from "../Dashboard/Resturant/ResturantProfile";
import RestaurantRoute from "../components/PrivateRoute/ResturantRoute";
import AddDonation from "../Dashboard/Resturant/AddDonation";
import MyDonations from "../Dashboard/Resturant/MyDonations";
import FeatureDonations from "../Dashboard/Admin/FeatureDonations";
import AllDonations from "../components/Donations/AllDonations";
import DonationDetails from "../components/Donations/DonationDetails";
import RestaurantRequestedDonations from "../Dashboard/Resturant/RestaurantRequestedDonations";
import CharityProfile from "../Dashboard/charity/CharityProfile";
import CharityRoute from "../components/PrivateRoute/CharityRoute";
import RestaurantRequests from "../Dashboard/charity/MyRequests";
import MyPickups from "../Dashboard/charity/MyPickups";
import ReceivedDonations from "../Dashboard/charity/ReceivedDonations";
import ManageRequests from "../Dashboard/Admin/ManageRequests";
import UpdateDonation from "../Dashboard/Resturant/updateDonation";
import DonationStats from "../Dashboard/Resturant/DonationStats";
import Forbidden from "../Forbidden/Forbidden";
import ErrorPage from "../components/pages/ErrorPage";
import ContactUs from "../components/pages/shared/ContactUs";
import AboutUs from "../components/pages/shared/AboutUs";
const stripePromise = loadStripe("pk_test_51RfiORBHGNpz4g3I9s5MtjAQEEGobnlmtGV6XpTP6J97PGGOSj0qdu8McIQLYeVCZzviVxTcmy8uDkixjjLSDVFi000ArB77tb");

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
        {
        path: "login",
        Component: Login,
      },
           {
        path: "contact",
        Component:ContactUs,
      },
          {
        path: "aboutus",
        element:<div className="mx-auto max-w-[90%]"><AboutUs/></div>,
      },
      {
        path: "register",
        Component: Register,
      }
      ,
      {
        path: "socaillogin",
        Component: SocialLogin,
      },
       {
      path: "donations",
      element: (
        <PrivateRoute>
          <AllDonations />
        </PrivateRoute>
      ),
    },
    {
      path: "donation/:id",
      element: (
        <PrivateRoute>
          <DonationDetails />
        </PrivateRoute>
      ),
    },
        {
        path: 'forbidden',
        Component: Forbidden
      },

     
    ]
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: "profile",
        element: <MyProfile />,
      },
      {
        path: "request-charity",
        element: (
      <Elements stripe={stripePromise}>
        <RequestCharityWrapper />
      </Elements>
        ),
      },
      {
        path: "favorites",
        element: <Favorites/>,
      },
      {
        path: "reviews",
        element: <MyReviews />,
      },
      {
        path: "transactions",
        element: <TransactionHistory />,
      },
       {
        path: "managerequests",
        element: <AdminRoute><ManageRequests /></AdminRoute>,
      },
       {
        path: "admin-profile",
        element: <AdminRoute><AdminProfile /></AdminRoute>,
      }
      ,
       {
        path: "manage-donations",
        element: <AdminRoute><ManageDonations /></AdminRoute>,
      },
       {
        path: "feature-donations",
        element: <AdminRoute><FeatureDonations /></AdminRoute>,
      },
      
       {
        path: "manage-users",
        element: <AdminRoute><ManageUsers /></AdminRoute>,
      },
       {
        path: "manage-role-requests",
        element: <AdminRoute><ManageRoleRequests /></AdminRoute>,
      },
        {
        path: "restaurant-profile",
        element: <RestaurantRoute><RestaurantProfile />,</RestaurantRoute>
      }
      ,
        {
        path: "add-donation",
        element: <RestaurantRoute><AddDonation />,</RestaurantRoute>
      }
       ,
        {
         path: "updatedonation/:id", 
        element: <RestaurantRoute><UpdateDonation />,</RestaurantRoute>
      },
        {
         path: "donation-statistics", 
        element: <RestaurantRoute><DonationStats />,</RestaurantRoute>
      }
       
       ,
        {
        path: "my-donations",
        element: <RestaurantRoute><MyDonations />,</RestaurantRoute>
      }
       ,
        {
        path: "requested-donations",
        element: <RestaurantRoute><RestaurantRequestedDonations />,</RestaurantRoute>
      },
         {
        path: "charity-profile",
        element: <CharityRoute><CharityProfile />,</CharityRoute>
      },
      
         {
        path: "request-donation",
        element: <CharityRoute><RestaurantRequests />,</CharityRoute>
      }
      ,
      
         {
        path: "my-pickups",
        element: <CharityRoute><MyPickups />,</CharityRoute>
      }
      ,
      
         {
        path: "received-donations",
        element: <CharityRoute><ReceivedDonations/>,</CharityRoute>
      }
       ,
      
         {
        path: "transactionhistory",
        element: <CharityRoute><TransactionHistory/>,</CharityRoute>
      }
    ],
  },

   {
    path: "*",
    Component: ErrorPage,
  },
]);