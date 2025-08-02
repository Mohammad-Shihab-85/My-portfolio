const cursor = document.querySelector(".cursor");

// cursor
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// nav
document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);
    const navHeight = document.querySelector("nav").offsetHeight;

    if (target) {
      const position = target.offsetTop;
      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    }
  });
});

// hover section

const HomesectionHover = document.getElementById("homeContainer");
const homeBtn = document.getElementById("homeBtn");

HomesectionHover.addEventListener("mouseover", () => {
  homeBtn.style.color = "#1bcaff";
  homeBtn.classList.add("active-link");
});

HomesectionHover.addEventListener("mouseout", () => {
  homeBtn.style.color = "";
  homeBtn.classList.remove("active-link");
});

const AboutsectionHover = document.getElementById("aboutContainer");
const aboutBtn = document.getElementById("aboutBtn");

AboutsectionHover.addEventListener("mouseover", () => {
  aboutBtn.style.color = "#1bcaff";
  aboutBtn.classList.add("active-link");
});

AboutsectionHover.addEventListener("mouseout", () => {
  aboutBtn.style.color = "";
  aboutBtn.classList.remove("active-link");
});

const ProjectssectionHover = document.getElementById("projectsContainer");
const projectsBtn = document.getElementById("projectsBtn");

ProjectssectionHover.addEventListener("mouseover", () => {
  projectsBtn.style.color = "#1bcaff";
  projectsBtn.classList.add("active-link");
});

ProjectssectionHover.addEventListener("mouseout", () => {
  projectsBtn.style.color = "";
  projectsBtn.classList.remove("active-link");
});

const SkillssectionHover = document.getElementById("ContactContainer");
const skillsBtn = document.getElementById("ContactBtn");

SkillssectionHover.addEventListener("mouseover", () => {
  skillsBtn.style.color = "#1bcaff";
  skillsBtn.classList.add("active-link");
});

SkillssectionHover.addEventListener("mouseout", () => {
  skillsBtn.style.color = "";
  skillsBtn.classList.remove("active-link");
});
