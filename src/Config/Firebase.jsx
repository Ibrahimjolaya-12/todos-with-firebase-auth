// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";  // custom ye code khud kia ha
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBA2Hg9MsFjyrjHpQQI1X6D_fblxuYGJgA",
  authDomain: "react-todo-3.firebaseapp.com",
  projectId: "react-todo-3",
  storageBucket: "react-todo-3.firebasestorage.app",
  messagingSenderId: "246260718793",
  appId: "1:246260718793:web:b50a2c0e1931f75f084118",
  measurementId: "G-E6EGWR704W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// custom ye code khud kia ha
const auth = getAuth(app)
const firestore = getFirestore(app)
export {auth , analytics, firestore}
export const storage = getStorage(app); // 3. Add this line to export storage
// const db = getFirestore(app)
//db = DataBase