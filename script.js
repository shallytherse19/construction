/* ============================================================
   MOBILE MENU TOGGLE
============================================================ */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

/* ============================================================
   MOBILE DROPDOWN FIX
============================================================ */
document.querySelectorAll(".has-dropdown > a").forEach(link => {
    link.addEventListener("click", (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            const dropdown = link.nextElementSibling;
            dropdown.classList.toggle("dropdown-open");
        }
    });
});

/* ============================================================
   PROCESS SLIDER FUNCTIONALITY
============================================================ */


const titles = [
    "Discussion",
    "Signing Agreement",
    "Design Finalization",
    "Execution",
    "Handover"
];

const points = [
    [
        "✔ Initial meeting to understand scope and objectives.",
        "✔ Discuss design ideas, functional needs, and timelines.",
        "✔ Explore preliminary budget considerations."
    ],
    [
        "✔ Formalize project scope, budget, and timelines.",
        "✔ Review and finalize contract terms and conditions."
    ],
    [
        "✔ Prepare initial blueprints and gather client feedback.",
        "✔ Refine designs with materials, color palette, and specifications."
    ],
    [
        "✔ Site preparation and groundwork.",
        "✔ Construction as per approved designs."
    ],
    [
        "✔ Comprehensive final inspections.",
        "✔ Client walkthrough and feedback."
    ]
];

const images = [
    "discussion.png",
    "signing.png",
    "design.png",
    "execution.png",
    "handover.png"
];

let step = 0;

function updateStep() {
    document.getElementById("step-title").innerText = titles[step];

    let listHTML = "";
    points[step].forEach(p => listHTML += `<li>${p}</li>`);
    document.getElementById("step-points").innerHTML = listHTML;

    document.getElementById("step-image").src = images[step];

    // Update progress icons
    document.querySelectorAll(".step-icon").forEach((icon, i) => {
        icon.classList.toggle("active-icon", i <= step);
    });
}

document.getElementById("nextBtn").addEventListener("click", () => {
    if (step < 4) step++;
    updateStep();
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (step > 0) step--;
    updateStep();
});

// Initialize
updateStep();



/* ============================================================
   FAQ OPEN / CLOSE (Optional: Smooth like your screenshot)
============================================================ */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});

/* ============================================================
   CLOSE NAV ON LINK CLICK (MOBILE)
============================================================ */
document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
            navLinks.classList.remove("open");
        }
    });
});
