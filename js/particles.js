particlesJS("particles-js", {
  particles: {
    number: {
      value: 65,
      density: {
        enable: true,
        value_area: 900
      }
    },
    color: {
      value: "#5FA8D3"
    },
    shape: {
      type: ["circle", "star"]
    },
    opacity: {
      value: 0.45,
      random: false
    },
    size: {
      value: 3,
      random: true
    },
    line_linked: {
      enable: true,
      distance: 140,
      color: "#5FA8D3",
      opacity: 0.25,
      width: 1
    },
    move: {
      enable: true,
      speed: 1.8,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "window",
    events: {
      onhover: {
        enable: true,
        mode: "grab"
      },
      onclick: {
        enable: false,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 140,
        line_linked: {
          opacity: 0.5
        }
      }
    }
  },
  retina_detect: true
});