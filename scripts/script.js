import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA8_QOdkWzspQGrqLMprndVrmx-g3ll3yw",
  authDomain: "foodgo-6e9ed.firebaseapp.com",
  projectId: "foodgo-6e9ed",
  databaseURL: "https://foodgo-6e9ed-default-rtdb.firebaseio.com",
  storageBucket: "foodgo-6e9ed.firebasestorage.app",
  messagingSenderId: "1062627607906",
  appId: "1:1062627607906:web:0a1d86a194836da3fa583b",
  measurementId: "G-R14S6NCGFE",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
