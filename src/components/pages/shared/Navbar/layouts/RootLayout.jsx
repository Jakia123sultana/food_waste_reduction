import {Outlet} from "react-router";
import Navbar from "../Navbar";
import Footer from "../../Footer/Footer";

const RootLayout = () => {
  return (
    <>
      <Navbar />
      <div className="mx-auto ">
        <Outlet />
      </div>
      <Footer/>
    </>
  );
};

export default RootLayout;
