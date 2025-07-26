// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7txJBTlPh5d4TbpK3mN_d0ejF5ehj8CY",
  authDomain: "simple-firebase-auth-c72da.firebaseapp.com",
  projectId: "simple-firebase-auth-c72da",
  storageBucket: "simple-firebase-auth-c72da.firebasestorage.app",
  messagingSenderId: "283777639750",
  appId: "1:283777639750:web:0fd5fcb22dc5ad7dacf147",
  measurementId: "G-HKFT2X5HZ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);