// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCUA-YmvNoSePxvG6hfZ7aRjUc0Li9EsFw",
  authDomain: "carbon-x-86993.firebaseapp.com",
  databaseURL: "https://carbon-x-86993-default-rtdb.firebaseio.com",
  projectId: "carbon-x-86993",
  storageBucket: "carbon-x-86993.firebasestorage.app",
  messagingSenderId: "775976061149",
  appId: "1:775976061149:web:acd39b6071cf94f6557334",
  measurementId: "G-JWJDJZ684Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };