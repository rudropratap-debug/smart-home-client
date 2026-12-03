import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD9JT6OGQvGEGN4rCQ32qJeVaHwE_4o3PA",
  authDomain: "smart-house-7b25a.firebaseapp.com",
  databaseURL: "https://smart-house-7b25a-default-rtdb.firebaseio.com",
  projectId: "smart-house-7b25a",
  storageBucket: "smart-house-7b25a.firebasestorage.app",
  messagingSenderId: "738014495027",
  appId: "1:738014495027:web:3e7d9a0c3f93411cba3e46"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export default database;