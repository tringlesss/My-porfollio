window.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("page-loaded");
});

const internalLinks = document.querySelectorAll(
  'a[href$=".html"]:not([target="_blank"])'
);

internalLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const destination = link.href;

    event.preventDefault();
    document.body.classList.add("fade-out");

    setTimeout(function () {
      window.location.href = destination;
    }, 450);
  });
});

const revealElements = document.querySelectorAll(
  "section, .skill-card, .project-card, .education-card, .experience-card"
);

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach(function (element) {
  element.classList.add("hidden");
  revealObserver.observe(element);
});

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener("scroll", function () {
  let currentSection = "";

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 180;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(function (link) {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function (card) {
  card.addEventListener("mousemove", function (event) {
    const cardBox = card.getBoundingClientRect();

    const mouseX = event.clientX - cardBox.left;
    const mouseY = event.clientY - cardBox.top;

    const centerX = cardBox.width / 2;
    const centerY = cardBox.height / 2;

    const rotateX = (mouseY - centerY) / 25;
    const rotateY = (centerX - mouseX) / 25;

    card.style.transform =
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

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
        value: 85,
        density: {
          enable: true,
          area: 900
        }
      },

      color: {
        value: ["#00aaff", "#6d28d9"]
      },

      links: {
        enable: true,
        color: "#00aaff",
        distance: 150,
        opacity: 0.25,
        width: 1
      },

      move: {
        enable: true,
        speed: 0.8,
        direction: "none",
        random: true,
        outModes: {
          default: "bounce"
        }
      },

      size: {
        value: {
          min: 1,
          max: 3
        }
      },

      opacity: {
        value: {
          min: 0.2,
          max: 0.5
        }
      }
    },

    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab"
        },

        onClick: {
          enable: true,
          mode: "push"
        }
      },

      modes: {
        grab: {
          distance: 170,
          links: {
            opacity: 0.7
          }
        },

        push: {
          quantity: 3
        }
      }
    }
  });
}