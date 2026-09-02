import "./style.css";
import Experience from "./Experience/Experience.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experience = new Experience(document.querySelector(".experience-canvas"));

// Production-Grade Scroll Parallax
// Connects the static 3D canvas to the user's scroll journey dynamically
window.addEventListener("load", () => {
    // We apply this to the canvas container to ensure we don't interfere with 
    // your internal Experience.js camera controls or rendering loop.
    gsap.to(".experience-canvas", {
        scrollTrigger: {
            trigger: ".page",
            start: "top top",
            end: "bottom bottom",
            scrub: 1, // Smooth, latency-free scrubbing
        },
        y: 100, // Subtle downward parallax
        rotationZ: 2, // Very slight rotation 
        scale: 1.05, // Gentle zoom
        ease: "none"
    });
});