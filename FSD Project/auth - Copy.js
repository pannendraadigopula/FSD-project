// SWITCH PANELS
const container = document.getElementById("container");
const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");

signupBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// ========== FIREBASE AUTH ==========
// auth and db are initialized in firebase-config.js

// SIGNUP with Firebase
document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  // Create user with Firebase Auth
  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      // Update display name
      return user.updateProfile({
        displayName: name
      }).then(() => {
        // Save user info to Firestore
        return db.collection("users").doc(user.uid).set({
          name: name,
          email: email,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      });
    })
    .then(() => {
      console.log("✅ Signup successful!");
      alert("Account created successfully! ✈️");
      window.location.href = "home.html";
    })
    .catch((error) => {
      console.error("❌ Signup error:", error.message);
      alert("Signup failed: " + error.message);
    });
});

// LOGIN with Firebase
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // Sign in with Firebase Auth
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      console.log("✅ Login successful!");
      alert("Welcome back! ✈️");
      window.location.href = "home.html";
    })
    .catch((error) => {
      console.error("❌ Login error:", error.message);
      alert("Login failed: " + error.message);
    });
});