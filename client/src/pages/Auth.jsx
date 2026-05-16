import React from "react";
import { BsRobot } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axios from "axios";
import { ServerUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

// Configure axios
axios.defaults.withCredentials = true;
axios.interceptors.request.use(
  (config) => {
    console.log("📤 Making request to:", config.url);
    console.log("📊 Request config:", config);
    return config;
  },
  (error) => {
    console.error("❌ Request config error:", error);
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (response) => {
    console.log("✅ Response received:", response);
    return response;
  },
  (error) => {
    console.error("❌ Response error:", error);
    console.error("Error response:", error.response);
    return Promise.reject(error);
  }
);

function Auth({ isModel = false }) {
  const dispatch = useDispatch();

  const handleGoogleAuth = async () => {
    try {
      console.log("🔐 Starting Google Auth...");
      console.log("🌐 API Server URL:", ServerUrl);
      console.log("📍 Frontend URL:", window.location.origin);
      console.log("🔗 Full endpoint:", ServerUrl + "/api/auth/google");
      
      const response = await signInWithPopup(auth, provider);
      let User = response.user;
      let name = User.displayName;
      let email = User.email;
      
      console.log("✅ Firebase Auth successful");
      console.log("📧 User email:", email);
      
      console.log("📤 Sending to backend:", {
        url: ServerUrl + "/api/auth/google",
        name,
        email,
      });
      
      const result = await axios.post(
        ServerUrl + "/api/auth/google",
        { name, email },
        { 
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          }
        },
      );
      
      console.log("✅ Backend auth successful:", result.data);
      dispatch(setUserData(result.data.data || result.data));
      
    } catch (error) {
      console.error("❌ Login Error Details:");
      console.error("Error type:", error.constructor.name);
      console.error("Error message:", error.message);
      console.error("Response status:", error.response?.status);
      console.error("Response data:", error.response?.data);
      console.error("Request URL:", error.request?.url);
      console.error("Request config:", error.config);
      console.error("Full error:", error);
      
      let errorMsg = error.message;
      if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.response?.status === 404) {
        errorMsg = "Backend API endpoint not found (404)";
      } else if (error.response?.status === 0 || error.code === "ERR_NETWORK") {
        errorMsg = "Cannot reach the backend server - Network Error";
      } else if (!error.response) {
        errorMsg = "No response from server - Please check if backend is running";
      }
      
      alert("Login failed: " + errorMsg);
      dispatch(setUserData(null));
    }
  };
  return (
    <div
      className={`
      w-full 
      ${isModel ? "py-4" : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}
    `}
    >
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05 }}
        className={`
        w-full 
        ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
        bg-white shadow-2xl border border-gray-200
      `}
      >
        <div className="flex flex-col items-center justify-center gap-3 mb-6">
          <div className="bg-[#1e1e1e] text-gray-300 p-2 rounded-[10px] shadow-sm">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              height="22"
              width="22"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <circle cx="12" cy="12" r="3" fill="currentColor"></circle>
            </svg>
          </div>
          <h1 className="font-serif text-2xl tracking-tight text-gray-900">
            Intellix
          </h1>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold text-center leading-snug mb-4">
          Continue with
          <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2">
            <IoSparkles size={16} />
            AI Smart Interview
          </span>
        </h1>

        <p className="text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8">
          Sign in to start AI-powered mock interviews, track your progress, and
          unlock detailed performance insights.
        </p>

        <motion.button
          onClick={handleGoogleAuth}
          whileHover={{ opacity: 0.9, scale: 1.03 }}
          whileTap={{ opacity: 1, scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md "
        >
          <FcGoogle size={20} />
          Continue with Google
        </motion.button>
      </motion.div>
    </div>
  );
}

export default Auth;
