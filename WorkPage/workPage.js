// =================================
// PROJECT INFORMATION
// =================================

const projects = [
  {
    title: "Intelligent Gmail Junk Filter",

    image: "../Assets/workPage/pr-5.png",

    description:
      "An automated email classification system using Python and rule-based detection to identify junk, suspicious, and legitimate emails. Integrated with Gmail and n8n to automatically categorize incoming emails and organize the inbox using custom labels.",

    technologies: [
      "Python",
      "FastAPI",
      "n8n",
      "Gmail API",
      "JSON",
      "Pytest",
      "Cloudflare Tunnel",
    ],

    github: "https://github.com/Nakul944/gmail_junk_filter.git",

    demo: "",
  },
  {
    title: "Financial Fraud Detection",

    image: "../Assets/workPage/pr-2.png",

    description:
      "An explainable financial fraud detection system using Graph Neural Networks to analyse transaction relationships and identify suspicious activities.",

    technologies: [
      "Python",
      "PyTorch",
      "PyTorch Geometric",
      "GCN",
      "Streamlit",
    ],

    github:
      "https://github.com/Nakul944/Explainable-Financial-Fraud-Detection-Using-GNN-A-Comparative-Study.git",

    demo: "",
  },

  {
    title: "Fake News Detection",

    image: "../Assets/workPage/pr-4.png",

    description:
      "An NLP-based Fake News Detection system that analyses textual information and classifies news statements using machine learning.",

    technologies: ["Python", "NLP", "Scikit-learn", "TF-IDF", "Streamlit"],

    github: "https://github.com/Nakul944/Fake_News_Detector.git",

    demo: "",
  },

  {
    title: "Resume AI",

    image: "../Assets/workPage/pr-3.png",

    description:
      "An AI-powered resume information extraction and scoring system designed to analyse resumes and assist with candidate evaluation.",

    technologies: ["Python", "NLP", "PyMuPDF4LLM", "XML Processing"],

    github: "https://github.com/Nakul944/Semantic-Resume-Ranking-System.git",

    demo: "",
  },

  {
    title: "Recipe Radar",

    image: "../Assets/workPage/pr-1.png",

    description:
      "A recipe discovery website developed as a college mini-project. The project focuses on creating a structured and visually appealing interface using HTML and CSS.",

    technologies: ["HTML5", "CSS3"],

    github: "https://github.com/Nakul944/RecipeRadar.git",

    demo: "",
  },
];

// =================================
// CURRENT PROJECT INDEX
// =================================

let currentProject = 0;

// =================================
// HTML ELEMENT REFERENCES
// =================================

const projectImage = document.getElementById("project-image");
const projectTitle = document.getElementById("project-title");
const projectDescription = document.getElementById("project-description");
const projectCounter = document.getElementById("project-counter");

const techList = document.getElementById("tech-list");
const projectLinks = document.getElementById("project-links");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const imageSection = document.getElementById("img-wrapper");
const descriptionSection = document.getElementById("prj-description");
const linksSection = document.getElementById("links");

// =================================
// DISPLAY PROJECT
// =================================

function displayProject(index, direction = null) {
  const project = projects[index];

  // 1. UPDATE PROJECT IMAGE

  projectImage.src = project.image;
  projectImage.alt = project.title + " preview";

  // 2. UPDATE PROJECT INFORMATION

  projectTitle.textContent = project.title;

  projectDescription.textContent = project.description;

  // 3. UPDATE PROJECT COUNTER

  projectCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  // 4. UPDATE TECHNOLOGIES

  techList.replaceChildren();

  project.technologies.forEach((technology) => {
    const tech = document.createElement("span");

    tech.textContent = technology;

    techList.appendChild(tech);
  });

  // 5. UPDATE PROJECT LINKS

  projectLinks.replaceChildren();

  // GitHub link

  if (project.github) {
    const githubItem = document.createElement("li");
    const githubLink = document.createElement("a");

    githubLink.href = project.github;
    githubLink.textContent = "GitHub Repository";

    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";

    githubItem.appendChild(githubLink);
    projectLinks.appendChild(githubItem);
  }

  // Live demo link

  if (project.demo) {
    const demoItem = document.createElement("li");
    const demoLink = document.createElement("a");

    demoLink.href = project.demo;
    demoLink.textContent = "Live Demo";

    demoLink.target = "_blank";
    demoLink.rel = "noopener noreferrer";

    demoItem.appendChild(demoLink);
    projectLinks.appendChild(demoItem);
  }

  // 6. PROJECT TRANSITIONS

  const sections = [imageSection, descriptionSection, linksSection];

  // Remove previous animation classes

  sections.forEach((section) => {
    section.classList.remove("slide-next", "slide-prev", "fade-in");
  });

  // Apply animations

  if (direction) {
    // Restart animations

    void imageSection.offsetWidth;

    // Image slide animation

    imageSection.classList.add(
      direction === "next" ? "slide-next" : "slide-prev",
    );

    // Text fade animation

    descriptionSection.classList.add("fade-in");
    linksSection.classList.add("fade-in");
  }
}

// =================================
// NEXT PROJECT
// =================================

nextBtn.addEventListener("click", () => {
  currentProject++;

  if (currentProject >= projects.length) {
    currentProject = 0;
  }

  displayProject(currentProject, "next");
});

// =================================
// PREVIOUS PROJECT
// =================================

prevBtn.addEventListener("click", () => {
  currentProject--;

  if (currentProject < 0) {
    currentProject = projects.length - 1;
  }

  displayProject(currentProject, "prev");
});

// =================================
// INITIAL PROJECT
// =================================

displayProject(currentProject);
