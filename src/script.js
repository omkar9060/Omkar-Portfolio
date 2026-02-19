// Typing Effect
const roles = ["Java Developer", "Full Stack Enthusiast", "REST API Builder"];
let i = 0, j = 0, current = "", isDeleting = false;

function typeEffect() {
    current = roles[i];
    if (!isDeleting) {
        document.getElementById("typing").textContent = current.slice(0, ++j);
        if (j === current.length) isDeleting = true;
    } else {
        document.getElementById("typing").textContent = current.slice(0, --j);
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % roles.length;
        }
    }
    setTimeout(typeEffect, 100);
}
typeEffect();

// Scroll Reveal
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});
document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// Project Data (From Resume)
const projects = {
    campus: {
        title: "Campus Event & Meeting Scheduler",
        description: `Developed a Java REST API for creating, updating, and managing events with validation and sorting features.

Built responsive HTML/CSS interfaces for event listings and booking.

Used Postman for endpoint testing and documentation.`
    },
    library: {
        title: "Library Management API",
        description: `Designed modules for Books, Members, and Loans with CRUD operations.

Added due-date and fine calculation logic with structured error handling.

Verified all endpoints using Postman collection.`
    },
    portfolio: {
        title: "Personal Portfolio Website",
        description: `Built a responsive portfolio website showcasing education, skills, and projects.

Implemented Flexbox and Grid layouts for modern design and accessibility.`
    }
};

function openModal(key) {
    document.getElementById("modalTitle").innerText = projects[key].title;
    document.getElementById("modalDescription").innerText = projects[key].description;
    document.getElementById("projectModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("projectModal");
    if (event.target === modal) {
        closeModal();
    }
}
