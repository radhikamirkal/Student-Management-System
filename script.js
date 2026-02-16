let students = [];
let originalStudents = [];

fetch("./students.json")
  .then(response => response.json())
  .then(data => {
    students = data;
    originalStudents = [...data];
    renderTable(students);
  })
  .catch(error => console.log("Error loading JSON:", error));



function renderTable(data) {
  const tableBody = document.getElementById("table-body");
  tableBody.innerHTML = "";

  data.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>
      <td>
        <img src="${student.img_src}" width="30" height="30">
        ${student.first_name} ${student.last_name}
      </td>
      <td>${student.gender}</td>
      <td>${student.class}</td>
      <td>${student.marks}</td>
      <td>${student.passing ? "Passing" : "Failed"}</td>
      <td>${student.email}</td>
    `;

    tableBody.appendChild(row);
  });
}

document.getElementById("search").addEventListener("input", function () {
  handleSearch();
});


function handleSearch() {
  const value = document.getElementById("search").value.toLowerCase();

  const filtered = originalStudents.filter(student =>
    student.first_name.toLowerCase().includes(value) ||
    student.last_name.toLowerCase().includes(value) ||
    student.email.toLowerCase().includes(value)
  );

  renderTable(filtered);
}


function sortAZ() {
  const sorted = [...students].sort((a, b) => {
    return (a.first_name + a.last_name)
      .localeCompare(b.first_name + b.last_name);
  });

  renderTable(sorted);
}

function sortZA() {
  const sorted = [...students].sort((a, b) => {
    return (b.first_name + b.last_name)
      .localeCompare(a.first_name + a.last_name);
  });

  renderTable(sorted);
}

function sortByMarks() {
  const sorted = [...students].sort((a, b) => a.marks - b.marks);
  renderTable(sorted);
}

function sortByPassing() {
  const filtered = students.filter(student => student.passing);
  renderTable(filtered);
}


function sortByClass() {
  const sorted = [...students].sort((a, b) => a.class - b.class);
  renderTable(sorted);
}

function sortByGender() {
  const males = students.filter(s => s.gender === "Male");
  const females = students.filter(s => s.gender === "Female");

  const container = document.getElementById("table-container");

  container.innerHTML = `
    <h2>Female Students</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Gender</th>
          <th>Class</th><th>Marks</th>
          <th>Passing</th><th>Email</th>
        </tr>
      </thead>
      <tbody id="female-body"></tbody>
    </table>

    <h2>Male Students</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Gender</th>
          <th>Class</th><th>Marks</th>
          <th>Passing</th><th>Email</th>
        </tr>
      </thead>
      <tbody id="male-body"></tbody>
    </table>
  `;

  renderGenderTable(females, "female-body");
  renderGenderTable(males, "male-body");
}

function renderGenderTable(data, id) {
  const tableBody = document.getElementById(id);
  tableBody.innerHTML = "";

  data.forEach(student => {
    tableBody.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>
          <img src="${student.img_src}" width="30" height="30">
          ${student.first_name} ${student.last_name}
        </td>
        <td>${student.gender}</td>
        <td>${student.class}</td>
        <td>${student.marks}</td>
        <td>${student.passing ? "Passing" : "Failed"}</td>
        <td>${student.email}</td>
      </tr>
    `;
  });
}
