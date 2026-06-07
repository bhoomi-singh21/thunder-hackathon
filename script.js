// Ship Selection

const planetData = {
    variables: {
        name: "SYNTAXIA-V",
        topic: "Variables",
        intro: "Variables are containers used to store data values in JavaScript.",
        tip: "Use let and const instead of var."
    }
};

let selectedShip = "Apollo JS";

document.querySelectorAll(".ship-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll(".ship-card").forEach(c =>
            c.classList.remove("active")
        );

        card.classList.add("active");

        selectedShip = card.querySelector("h4").innerText;
    });
});

// Start Journey

const startBtn = document.getElementById("start-journey-btn");

startBtn.addEventListener("click", () => {

    document.getElementById("landing-page").classList.remove("active-screen");
    document.getElementById("landing-page").classList.add("hidden-screen");

    document.getElementById("galaxy-map").classList.remove("hidden-screen");

    document.getElementById("active-ship-name").textContent = selectedShip;
});

// Planet Clicks

document.querySelectorAll(".planet-node.unlocked").forEach(planet => {

    planet.addEventListener("click", () => {

        document.getElementById("scanner-empty-state").classList.add("hidden");
        document.getElementById("scanner-active-state").classList.remove("hidden");

        document.getElementById("scan-planet-name").textContent =
            planet.querySelector(".planet-name").textContent;

        document.getElementById("scan-planet-topic").textContent =
            planet.querySelector(".planet-topic").textContent;

        const planetKey = planet.dataset.planet;

        document.getElementById("modal-planet-name").textContent =
            planetData[planetKey].name;

        document.getElementById("learn-intro-text").textContent =
            planetData[planetKey].intro;

        document.getElementById("learn-pro-tip").textContent =
            planetData[planetKey].tip;

    });

});

// Land Planet

const landBtn = document.getElementById("land-planet-btn");

if(landBtn){

    landBtn.addEventListener("click", () => {

        document.getElementById("planet-modal").classList.remove("hidden");

    });

}

// Close Modal

const closeBtn = document.getElementById("close-modal-btn");

if(closeBtn){

    closeBtn.addEventListener("click", () => {

        document.getElementById("planet-modal").classList.add("hidden");

    });

}

// Tabs

document.querySelectorAll(".tab-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelectorAll(".tab-btn")
            .forEach(b => b.classList.remove("active"));

        document.querySelectorAll(".tab-panel")
            .forEach(p => p.classList.remove("active"));

        btn.classList.add("active");

        const tab = btn.dataset.tab;

        document
            .getElementById(`tab-${tab}`)
            .classList.add("active");

    });

});

// Sound Buttons

const soundBtn = document.getElementById("toggle-sound");
const musicBtn = document.getElementById("toggle-music");

let soundOn = true;
let musicOn = true;

soundBtn.addEventListener("click", () => {

    soundOn = !soundOn;

    soundBtn.querySelector(".status").textContent =
        soundOn ? "SOUND ON" : "SOUND OFF";

});

musicBtn.addEventListener("click", () => {

    musicOn = !musicOn;

    musicBtn.querySelector(".status").textContent =
        musicOn ? "MUSIC ON" : "MUSIC OFF";

});

console.log("JS Galaxy Loaded Successfully");