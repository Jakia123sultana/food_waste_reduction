// SocialLogin.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const SocialLogin = () => {
  const { signInWithGoogle } = useAuth();
  const axiosInstance = useAxiosSecure();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || "/";

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;
      console.log(user.photoURL)
      const userInfo = {
        email: user.email,
        role: "user",
        displayName: user.displayName,
        photoURL: user.photoURL,  // include this
        joinedDate: new Date().toISOString()
      };
      const res = await axiosInstance.post("/users", userInfo);
      console.log("User saved:", res.data);
      navigate(from);
    } catch (error) {
      console.error("Google SignIn error:", error);
    }
  };

  return (
    <div className="text-center">
      <p className="mb-4">OR</p>
      <button
        onClick={handleGoogleSignIn}
        className="btn bg-white border-yellow-700 border-2 text-yellow-700 "
      >
        Login with Google
      </button>
    </div>
  );
};

export default SocialLogin;
