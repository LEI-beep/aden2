// Data
const projectsData = [
  { title: "Portfolio Website", desc: "A personal portfolio built with React and Tailwind CSS.", link: "https://example.com/portfolio" },
  { title: "Weather App", desc: "A simple weather forecast app using OpenWeatherMap API.", link: "https://example.com/weather" },
  { title: "Task Manager", desc: "A productivity app for tracking daily tasks.", link: "https://example.com/tasks" },
];

const certificatesData = [
  { title: "Apply AI: Analyze Customer Review", issuer: "CISCO", link: "#", image: "images/1000155021.jpg" },
  { title: "Apply AI: Update your Resume", issuer: "CISCO", link: "#", image: "images/1000155022.jpg" },
  { title: "AI Fundamentals with IBM", issuer: "CISCO", link: "#", image: "images/1000155023.jpg" },
];

const socialLinks = [
  { name: "GitHub", url: "https://github.com/JoshuaTuazon2003" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/tuaz-zon-30b441366" },
  { name: "Facebook", url: "https://www.facebook.com" },
];

// DOM Elements
const mainContent = document.getElementById("main-content");
const navButtons = document.querySelectorAll("#navbar button");

// Render Functions
function renderHome() {
  mainContent.innerHTML = `
    <section class="home">
      <img src="images/7eef3dd7-7d79-4aab-ae8b-8c3e74e3ab9e.jpg" alt="Profile">
      <p>Hello! I'm a passionate developer focused on building amazing web experiences. Specializing in modern web technologies and creative solutions.</p>
    </section>
  `;
}

function renderAbout() {
  mainContent.innerHTML = `
    <section class="about">
      <h2>About Me</h2>
      <p>I'm a 3rd year BSIT student majoring in Web Development. I’m passionate about creating responsive, user-friendly websites and continuously learning new technologies.</p>
      <div class="skills">
        <div>
          <h3>Frontend</h3>
          <p>React, Vue, Tailwind, WebGL</p>
        </div>
        <div>
          <h3>Backend</h3>
          <p>Node.js, Python, MongoDB, AWS</p>
        </div>
      </div>
    </section>
  `;
}

function renderProjects() {
  let html = `<section class="projects"><h2>Featured Projects</h2><div class="card-grid">`;
  projectsData.forEach(project => {
    html += `
      <div class="card">
        <div class="card-content">
          <h3>${project.title}</h3>
          <p>${project.desc}</p>
          <a href="${project.link}" target="_blank">View Project →</a>
        </div>
      </div>
    `;
  });
  html += `</div></section>`;
  mainContent.innerHTML = html;
}

function renderCertificates() {
  let html = `<section class="certificates"><h2>My Certificates</h2><div class="card-grid">`;
  certificatesData.forEach(cert => {
    html += `
      <div class="card">
        <img src="${cert.image}" alt="${cert.title}">
        <div class="card-content">
          <h3>${cert.title}</h3>
          <p>Issued by: ${cert.issuer}</p>
          <a href="${cert.link}" target="_blank">View Certificate</a>
        </div>
      </div>
    `;
  });
  html += `</div></section>`;
  mainContent.innerHTML = html;
}

function renderSocial() {
  let html = `<section class="social"><h2>Connect With Me</h2>`;
  socialLinks.forEach(link => {
    html += `<a href="${link.url}" target="_blank">${link.name}</a>`;
  });
  html += `</section>`;
  mainContent.innerHTML = html;
}

// Navigation
function setActiveSection(section) {
  navButtons.forEach(btn => btn.classList.remove("active"));
  document.querySelector(`#navbar button[data-section="${section}"]`).classList.add("active");

  switch(section) {
    case "home": renderHome(); break;
    case "about": renderAbout(); break;
    case "projects": renderProjects(); break;
    case "certificates": renderCertificates(); break;
    case "social": renderSocial(); break;
  }
}

// Initial Render
setActiveSection("home");

// Event Listeners
navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const section = btn.getAttribute("data-section");
    setActiveSection(section);
  });
});