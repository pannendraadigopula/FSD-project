// ========== FIREBASE AUTH STATE ==========
// auth is initialized in firebase-config.js
let userSection = document.getElementById("userSection");

// Listen for auth state changes
auth.onAuthStateChanged((user) => {
  if (user) {
    // User is signed in
    const userName = user.displayName || user.email;
    console.log("✅ User logged in:", userName);

    userSection.innerHTML = `
      <span>Welcome, ${userName} ✈️</span>
      <button onclick="logout()" style="margin-left:10px; cursor:pointer; background:#e74c3c; color:#fff; border:none; padding:6px 14px; border-radius:5px;">Logout</button>
    `;
  } else {
    // User is signed out
    userSection.innerHTML = `<a href="index.html">Login / Signup</a>`;
  }
});

// LOGOUT
function logout() {
  auth.signOut().then(() => {
    console.log("✅ Logged out successfully");
    window.location.href = "index.html";
  }).catch((error) => {
    console.error("❌ Logout error:", error.message);
  });
}

// ========== DATE PICKER MIN DATE ==========
const today = new Date().toISOString().split("T")[0];

document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
});

// ========== OFFERS SLIDER ==========
const track = document.getElementById("sliderTrack");

let position = 0;
const cardWidth = 280;

const cards = track.children;
const totalCards = cards.length;

// clone first 3 cards
for (let i = 0; i < 3; i++) {
    let clone = cards[i].cloneNode(true);
    track.appendChild(clone);
}

function slideOffers() {
    position++;
    track.style.transition = "transform 0.5s ease-in-out";
    track.style.transform = `translateX(-${position * cardWidth}px)`;

    if (position === totalCards) {
        setTimeout(() => {
            track.style.transition = "none";
            track.style.transform = "translateX(0px)";
            position = 0;
        }, 500);
    }
}

setInterval(slideOffers, 3000);

// ========== EXPLORE SLIDER ==========
const exploreTrack = document.getElementById("exploreTrack");

let explorePosition = 0;
const exploreCardWidth = 320;

const exploreCards = exploreTrack.children;
const exploreTotal = exploreCards.length;

for (let i = 0; i < 3; i++) {
    let clone = exploreCards[i].cloneNode(true);
    exploreTrack.appendChild(clone);
}

function slideExplore() {
    explorePosition++;

    exploreTrack.style.transition = "transform 0.5s ease-in-out";
    exploreTrack.style.transform =
        `translateX(-${explorePosition * exploreCardWidth}px)`;

    if (explorePosition === exploreTotal) {
        setTimeout(() => {
            exploreTrack.style.transition = "none";
            exploreTrack.style.transform = "translateX(0px)";
            explorePosition = 0;
        }, 500);
    }
}

setInterval(slideExplore, 4000);

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(i => {
            if (i !== item) {
                i.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});