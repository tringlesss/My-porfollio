// =========================
// Calculator
// =========================

const display = document.getElementById("display");
const calculatorButtons = document.querySelectorAll(".buttons button");

if (display) {
  calculatorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const value = button.textContent.trim();

      if (value === "C") {
        display.value = "";
        return;
      }

      if (value === "⌫") {
        display.value = display.value.slice(0, -1);
        return;
      }

      if (value === "=") {
        try {
          const allowedExpression = /^[0-9+\-*/.()\s]+$/;

          if (
            display.value === "" ||
            !allowedExpression.test(display.value)
          ) {
            display.value = "Error";
            return;
          }

          display.value = Function(
            `"use strict"; return (${display.value})`
          )();
        } catch (error) {
          display.value = "Error";
        }

        return;
      }

      if (display.value === "Error") {
        display.value = "";
      }

      display.value += value;
    });
  });
}


// =========================
// Portfolio page transition
// =========================

const calculatorLink = document.getElementById("calculator-link");

if (calculatorLink) {
  calculatorLink.addEventListener("click", function (event) {
    event.preventDefault();

    document.body.classList.add("fade-out");

    setTimeout(function () {
      window.location.href = calculatorLink.href;
    }, 500);
  });
}


// =========================
// Particle background
// =========================

const particlesContainer = document.getElementById("particles-js");

if (
  particlesContainer &&
  typeof tsParticles !== "undefined"
) {
  tsParticles.load("particles-js", {
    background: {
      color: {
        value: "transparent"
      }
    },

    particles: {
      number: {
        value: 99
      },

      color: {
        value: "#0099ff"
      },

      links: {
        enable: true,
        color: "#0099ff",
        distance: 150,
        opacity: 0.3,
        width: 1
      },

      move: {
        enable: true,
        speed: 1
      },

      size: {
        value: 3
      },

      opacity: {
        value: 0.4
      }
    }
  });
}