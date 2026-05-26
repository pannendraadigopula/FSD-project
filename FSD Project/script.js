let userName = localStorage.getItem("userName");
let userSection = document.getElementById("userSection");

console.log("Stored Name:", userName); // debug

if (userName && userName !== "null") {
  userSection.innerHTML = `
    <span>Welcome, ${userName} ✈️</span>
    <button onclick="logout()">Logout</button>
  `;
}

function logout() {
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userPassword");

  window.location.href = "index.html";
}
const today = new Date().toISOString().split("T")[0];

document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
});
const track = document.getElementById("sliderTrack");

let position = 0;
const cardWidth = 280; // adjust if needed

// CLONE first few cards and append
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

    // when reached cloned part → reset smoothly
    if (position === totalCards) {
        setTimeout(() => {
            track.style.transition = "none";
            track.style.transform = "translateX(0px)";
            position = 0;
        }, 500);
    }
}

// AUTO SLIDE
setInterval(slideOffers, 3000);
const exploreTrack = document.getElementById("exploreTrack");

let explorePosition = 0;
const exploreCardWidth = 320; // match CSS (card + gap)

// CLONE first few cards
const exploreCards = exploreTrack.children;
const exploreTotal = exploreCards.length;

// clone first 3 cards
for (let i = 0; i < 3; i++) {
    let clone = exploreCards[i].cloneNode(true);
    exploreTrack.appendChild(clone);
}

function slideExplore() {
    explorePosition++;

    exploreTrack.style.transition = "transform 0.5s ease-in-out";
    exploreTrack.style.transform =
        `translateX(-${explorePosition * exploreCardWidth}px)`;

    // reset smoothly when clones end
    if (explorePosition === exploreTotal) {
        setTimeout(() => {
            exploreTrack.style.transition = "none";
            exploreTrack.style.transform = "translateX(0px)";
            explorePosition = 0;
        }, 500);
    }
}

// AUTO SLIDE
setInterval(slideExplore, 4000);
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // close others
        faqItems.forEach(i => {
            if (i !== item) {
                i.classList.remove("active");
            }
        });

        // toggle current
        item.classList.toggle("active");
    });
});