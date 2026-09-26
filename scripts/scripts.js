const navbar = document.querySelectorAll("nav div")[1];

if (navbar) {
    navbar.innerHTML = sections
        .map(s => `<a class="btn btn-dark btn-sm me-1" href="#${s.id}">${s.label}</a>`)
        .join("");
}

const notes_section = document.getElementById("notes");

if (notes_section) {
    const header = `<button class="list-group-item list-group-item-secondary fw-semibold">Notes</button>`;
    const links = notesData.map(n => `
    <a href="${n.url}" 
       target="_blank" 
       rel="noopener noreferrer" 
       class="list-group-item list-group-item-action">
      ${n.label}
    </a>
  `).join("");

    notes_section.innerHTML = header + links;
}

const projects_section = document.getElementById("projects")

if (projects_section) {
    const header = `<button class="list-group-item list-group-item-secondary fw-semibold">Projects</button>`;
    const links = projectsData.map(p => `
    <a href="${p.url}" 
       target="_blank" 
       rel="noopener noreferrer" 
       class="list-group-item list-group-item-action">
      ${p.label}
    </a>
  `).join("");

    projects_section.innerHTML = header + links;
}

const contacts_section = document.getElementById("contacts").querySelector("ul")

if (contacts_section)
    contacts_section.innerHTML = contacts
        .map(c => `<li> <a href="${c.url}" target="_blank" class="text-light text-decoration-none">${c.label}</a></li>`)
        .join("")


const skills_sections = document.getElementById("knowledge").querySelectorAll("button")[1]

if (skills_sections)
    skills_sections.innerHTML += skills.map(s => `<li>${s}</li>`).join("")






