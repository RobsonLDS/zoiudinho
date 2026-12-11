tsParticles.load("particles-bg", {
    background: {
        color: "#03060f"
    },
    fpsLimit: 60,
    particles: {
        color: {
            value: ["#ffc400", "#1e90ff", "#ffffff"]
        },
        links: {
            color: "#1668e3",
            distance: 120,
            enable: true,
            opacity: 0.35,
            width: 1
        },
        collisions: {
            enable: false
        },
        move: {
            direction: "none",
            enable: true,
            outModes: {
                default: "bounce"
            },
            random: false,
            speed: 1,
            straight: false
        },
        number: {
            density: {
                enable: true,
                area: 800
            },
            value: 60
        },
        opacity: {
            value: 0.55
        },
        shape: {
            type: "circle"
        },
        size: {
            value: { min: 1, max: 3 }
        }
    },
    detectRetina: true,
    interactivity: {
        events: {
            onHover: {
                enable: true,
                mode: "repulse"
            },
            onClick: {
                enable: true,
                mode: "push"
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                links: {
                    opacity: 0.3
                }
            },
            repulse: {
                distance: 60,
                duration: 2,
                factor: 20,
                speed: 0.5
            },
            push: {
                quantity: 2
            }
        }
    }
});
