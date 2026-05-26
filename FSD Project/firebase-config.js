// ========== FIREBASE CONFIGURATION ==========
// SkyReserve - Flight Booking System
// Using Firebase compat SDK (works with <script> tags, no bundler needed)

const firebaseConfig = {
  apiKey: "AIzaSyAszTr2Q7d4fX9w6BqU4xG-tHS1_8fHbnY",
  authDomain: "fsdfinal-c7615.firebaseapp.com",
  projectId: "fsdfinal-c7615",
  storageBucket: "fsdfinal-c7615.firebasestorage.app",
  messagingSenderId: "799746782031",
  appId: "1:799746782031:web:66a5266dcc410abe910b3a",
  measurementId: "G-4YVC7RX6H6"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

// Initialize Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();

// Initialize Analytics (optional - won't break if blocked by ad-blockers)
let analytics = null;
try {
  analytics = firebase.analytics();
} catch (e) {
  console.warn("Analytics not available:", e.message);
}

console.log("✅ Firebase connected successfully!");
console.log("✅ Auth service ready");
console.log("✅ Firestore database ready");
