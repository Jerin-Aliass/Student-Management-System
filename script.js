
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

        editRoll = roll;
        submitBtn.textContent = "Update Student";
        cancelBtn.style.display = "inline-block";
    }
}
 function deleteStudent(roll) {

    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    students = students.filter(function(student) {
        return student.roll !== roll;
    });

    saveStudents();
    displayStudents();
}
// Get the form and student list from HTML
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");
const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");
const recentStudents = document.getElementById("recentStudents");
const sortStudents = document.getElementById("sortStudents");
sortStudents.addEventListener("change", function() {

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
// Store student records
let students = JSON.parse(window.localStorage.getItem("students"))||[];
let editRoll=null;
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
    // Check for duplicate roll numbers
const duplicate = students.find(function(s) {
    return s.roll === roll && s.roll !== editRoll;
});

if (duplicate) {
    alert("A student with this roll number already exists!");
    return;
}
    // Create a student object
    const student = {
        name: name,
        roll: roll,
        course: course,
        email: email
    };

    if (editRoll === null) {
    students.push(student);
} else {
    const index = students.findIndex(function(s) {
        return s.roll === editRoll;
    });

    students[index] = student;
    editRoll = null;
}

saveStudents();
displayStudents();
studentForm.reset();
submitBtn.textContent = "Add Student";
cancelBtn.style.display = "none";


});

// Display students in the table
function displayStudents() {

    studentList.innerHTML = "";

    // Sort students alphabetically (A-Z)
    const sortedStudents = [...students].sort(function(a, b) {

    const sortValue = sortStudents.value;

    if (sortValue === "az") {
        return a.name.localeCompare(b.name);
    }

    if (sortValue === "za") {
        return b.name.localeCompare(a.name);
    }

    if (sortValue === "rollAsc") {
        return a.roll.localeCompare(b.roll, undefined, { numeric: true });
    }

    if (sortValue === "rollDesc") {
        return b.roll.localeCompare(a.roll, undefined, { numeric: true });
    }

});

    sortedStudents.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
                <button class="edit-btn" onclick="editStudent('${student.roll}')">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteStudent('${student.roll}')">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);

    });

    updateDashboard();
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

    if (filteredStudents.length === 0) {
        studentList.innerHTML = `
            <tr>
                <td colspan="5">No students found!</td>
            </tr>
        `;
        return;
    }

    const sortedStudents = [...filteredStudents].sort(function(a, b) {

        const sortValue = sortStudents.value;

        if (sortValue === "az") {
            return a.name.localeCompare(b.name);
        }

        if (sortValue === "za") {
            return b.name.localeCompare(a.name);
        }

        if (sortValue === "rollAsc") {
            return a.roll.localeCompare(b.roll, undefined, { numeric: true });
        }

        if (sortValue === "rollDesc") {
            return b.roll.localeCompare(a.roll, undefined, { numeric: true });
        }

    });

    sortedStudents.forEach(function(student) {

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

function cancelEdit() {
    editRoll = null;
    studentForm.reset();
    submitBtn.textContent = "Add Student";
    cancelBtn.style.display = "none";
}

cancelBtn.addEventListener("click", cancelEdit);
function updateDashboard() {
    totalStudents.textContent = students.length; 

    const courses = new Set(
        students.map(function(student) {
            return student.course.trim().toLowerCase();
        })
    );

    totalCourses.textContent = courses.size;
    displayRecentStudents();
}
function displayRecentStudents() {
    recentStudents.innerHTML = "";

    const recent = students.slice(-3).reverse();

    recent.forEach(function(student) {
        const item = document.createElement("li");
        item.textContent = student.name + " - " + student.course;

        recentStudents.appendChild(item);
    });
}