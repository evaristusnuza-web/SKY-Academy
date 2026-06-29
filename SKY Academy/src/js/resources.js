const resourceGrid = document.getElementById("resourceGrid");

const resources = [
  {
    title: "GCE Mathematics Paper 1",
    subject: "Mathematics",
    year: "2023",
    type: "Past GCE",
    description: "Official GCE paper with marking guide.",
  },
  {
    title: "Biology Workbook: Genetics",
    subject: "Biology",
    year: "2024",
    type: "Workbook",
    description: "Daily task worksheet with practice questions.",
  },
  {
    title: "GCE English Language Essay Pack",
    subject: "English Language",
    year: "2022",
    type: "Past GCE",
    description: "Essay prompts and sample answers for revision.",
  },
];

resourceGrid.innerHTML = resources
  .map(
    (resource) => `
    <div class="resource-card">
      <h3>${resource.title}</h3>
      <p>${resource.subject} • ${resource.type} • ${resource.year}</p>
      <p class="muted">${resource.description}</p>
      <a href="#">Open file</a>
    </div>
  `
  )
  .join("");
