import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBIh2VCdezAlqjemVLU2hea2UzizsoG6oQ",
  authDomain: "contact-vite-bae2a.firebaseapp.com",
  projectId: "contact-vite-bae2a",
  storageBucket: "contact-vite-bae2a.appspot.com",
  messagingSenderId: "1051134786969",
  appId: "1:1051134786969:web:1f6f34cbdbe5c78f79e708"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
