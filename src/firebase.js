// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUAGcDOo60Wj-jdGmUTJwIIPkHJG0W94c",
  authDomain: "music-player-app-4514c.firebaseapp.com",
  projectId: "music-player-app-4514c",
  storageBucket: "music-player-app-4514c.firebasestorage.app",
  messagingSenderId: "413611049360",
  appId: "1:413611049360:web:0d4e862ee832a8b76db315",
  measurementId: "G-QLYT89YV7E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);