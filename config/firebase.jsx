// config/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAD00wUm1lAj0hHc_ILXaSnhKYBayMjOAc",
  authDomain: "inventoryapp-ad454.firebaseapp.com",
  projectId: "inventoryapp-ad454",
  storageBucket: "inventoryapp-ad454.firebasestorage.app",
  messagingSenderId: "313229383626",
  appId: "1:313229383626:web:8c2d498836029a9a41a133",
};

// Inisialisasi App (Cegah inisialisasi ganda)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Inisialisasi Auth & DB
const auth = getAuth(app);
const db = getFirestore(app);

// EKSPOR WAJIB MENGGUNAKAN KURUNG KURAWAL
export { auth, db };
