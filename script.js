
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}
function editStudent(roll) {

    const student = students.find(function(student) {
        return student.roll === roll;
    });

    if (student) {

        document.getElementById("name").value = student.name;
        document.getElementById("roll").value = student.roll;
        document.getElementById("course").value = student.course;
        document.getElementById("email").value = student.email;

        students = students.filter(function(s) {
            return s.roll !== roll;
        });

    }

}
 function deleteStudent(roll) {
    students = students.filter(function(student) {
        return student.roll !== roll;
    });
    saveStudents();
    displayStudents();

}
// Get the form and student list from HTML
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Store student records
let students = JSON.parse(window.localStorage.getItem("students"))||[];
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}
// Add student when form is submitted
studentForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values from input fields
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const course = document.getElementById("course").value;
    const email = document.getElementById("email").value;

    // Create a student object
    const student = {
        name: name,
        roll: roll,
        course: course,
        email: email
    };

    // Add student to the array
    students.push(student);
    saveStudents();
    // Display student records
    displayStudents();

    // Clear the form
    studentForm.reset();

});

// Display students in the table
function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
    <button onclick="editStudent('${student.roll}')">
        Edit
    </button>

    <button onclick="deleteStudent('${student.roll}')">
        Delete
    </button>
</td>
        `;

        studentList.appendChild(row);

    });

}

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );

    });

    displayFilteredStudents(filteredStudents);

});

function displayFilteredStudents(filteredStudents) {

    studentList.innerHTML = "";

    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>Added</td>
        `;

        studentList.appendChild(row);

    });

}
displayStudents();