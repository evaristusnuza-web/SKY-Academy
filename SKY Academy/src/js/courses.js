const courseGrid = document.getElementById("courseGrid");
const searchInput = document.querySelector(".search");

const courses = [
  "Mathematics",
  "Further Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "ICT",
  "Technical Drawing",
  "English Language",
  "French",
  "Literature in English",
  "Spanish",
  "Economics",
  "Geography",
  "History",
  "Government",
  "Religious Studies",
  "Philosophy",
  "Civic Education",
  "Accounting",
  "Commerce",
  "Business Studies",
  "Marketing",
  "Agricultural Science",
  "Food Science & Nutrition",
  "Home Economics",
  "Physical Education",
  "Fine Arts",
];

const renderCourses = (items) => {
  courseGrid.innerHTML = items
    .map(
      (course) => `
      <div class="course-card">
        <h3>${course}</h3>
        <p class="muted">O-Level • Core subject</p>
      </div>
    `
    )
    .join("");
};

searchInput.addEventListener("input", (event) => {
  const value = event.target.value.toLowerCase();
  const filtered = courses.filter((course) => course.toLowerCase().includes(value));
  renderCourses(filtered);
});

renderCourses(courses);
