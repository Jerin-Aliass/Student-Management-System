// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const courseInput = document.getElementById("course");
const admissionYearInput = document.getElementById("admissionYear");
const emailInput = document.getElementById("email");

const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");

const recentStudents = document.getElementById("recentStudents");

const searchInput = document.getElementById("search");
const sortStudents = document.getElementById("sortStudents");

const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");
const importFile = document.getElementById("importFile");
const clearAllBtn = document.getElementById("clearAllBtn");

const studentModal = document.getElementById("studentModal");
const closeModal = document.getElementById("closeModal");

// Load saved students
let students = JSON.parse(localStorage.getItem("students")) || [];
let editRoll = null;


// Save students to local storage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const course = courseInput.value.trim();
    const admissionYear = admissionYearInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !roll || !course || !admissionYear || !email) {
        alert("Please fill in all fields correctly!");
        return;
    }

    // Check duplicate roll number
    const duplicate = students.find(function(student) {
        return (
            student.roll.toLowerCase() === roll.toLowerCase() &&
            student.roll !== editRoll
        );
    });

    if (duplicate) {
        alert("A student with this roll number already exists!");
        return;
    }

    const student = {
        name: name,
        roll: roll,
        course: course,
        admissionYear: admissionYear,
        email: email
    };

    if (editRoll === null) {

        students.push(student);

    } else {

        const index = students.findIndex(function(student) {
            return student.roll === editRoll;
        });

        if (index !== -1) {
            students[index] = student;
        }

        editRoll = null;
    }

    saveStudents();
    studentForm.reset();

    submitBtn.textContent = "Add Student";
    cancelBtn.style.display = "none";

    displayStudents();
});


// Edit student
function editStudent(roll) {

    const student = students.find(function(student) {
        return student.roll === roll;
    });

    if (!student) return;

    nameInput.value = student.name;
    rollInput.value = student.roll;
    courseInput.value = student.course;
    admissionYearInput.value = student.admissionYear || "";
    emailInput.value = student.email;

    editRoll = roll;

    submitBtn.textContent = "Update Student";
    cancelBtn.style.display = "inline-block";

    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// Cancel editing
function cancelEdit() {

    editRoll = null;

    studentForm.reset();

    submitBtn.textContent = "Add Student";
    cancelBtn.style.display = "none";
}

cancelBtn.addEventListener("click", cancelEdit);


// Delete student
function deleteStudent(roll) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(function(student) {
        return student.roll !== roll;
    });

    saveStudents();
    displayStudents();
}


// Search students
searchInput.addEventListener("input", displayStudents);


// Sort students
sortStudents.addEventListener("change", displayStudents);


// Display students
function displayStudents() {

    studentList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    // Filter students
    let filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue) ||
            String(student.admissionYear || "").includes(searchValue)
        );

    });


    // Sort students
    filteredStudents.sort(function(a, b) {

        const sortValue = sortStudents.value;

        if (sortValue === "az") {
            return a.name.localeCompare(b.name);
        }

        if (sortValue === "za") {
            return b.name.localeCompare(a.name);
        }

        if (sortValue === "rollAsc") {
            return a.roll.localeCompare(b.roll, undefined, {
                numeric: true
            });
        }

        if (sortValue === "rollDesc") {
            return b.roll.localeCompare(a.roll, undefined, {
                numeric: true
            });
        }

        if (sortValue === "admissionAsc") {
            return Number(a.admissionYear || 0) -
                   Number(b.admissionYear || 0);
        }

        if (sortValue === "admissionDesc") {
            return Number(b.admissionYear || 0) -
                   Number(a.admissionYear || 0);
        }

        if (sortValue === "recent") {
            return students.indexOf(b) - students.indexOf(a);
        }

        return 0;
    });


    // Show message if no students found
    if (filteredStudents.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="6" style="padding: 30px; text-align: center; color: #64748b;">
                    No student records found.
                    <br>
                    <small>Add a new student to get started!</small>
                </td>
            </tr>
        `;

        updateDashboard();
        return;
    }


    // Create student rows
    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const rollCell = document.createElement("td");
        const courseCell = document.createElement("td");
        const admissionYearCell = document.createElement("td");
        const emailCell = document.createElement("td");
        const actionCell = document.createElement("td");

        nameCell.textContent = student.name;
        rollCell.textContent = student.roll;
        courseCell.textContent = student.course;
        admissionYearCell.textContent = student.admissionYear || "—";
        emailCell.textContent = student.email;


        // View button
        const viewBtn = document.createElement("button");
        viewBtn.textContent = "View";
        viewBtn.className = "view-btn";
        viewBtn.type = "button";

        viewBtn.addEventListener("click", function() {
            viewStudent(student.roll);
        });


        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.type = "button";

        editBtn.addEventListener("click", function() {
            editStudent(student.roll);
        });


        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function() {
            deleteStudent(student.roll);
        });


        actionCell.appendChild(viewBtn);
        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(rollCell);
        row.appendChild(courseCell);
        row.appendChild(admissionYearCell);
        row.appendChild(emailCell);
        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

    updateDashboard();
}


// Update dashboard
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


// Recently added students
function displayRecentStudents() {

    recentStudents.innerHTML = "";

    const recent = students.slice(-3).reverse();

    recent.forEach(function(student) {

        const item = document.createElement("li");

        item.textContent = student.name + " - " + student.course;

        recentStudents.appendChild(item);
    });
}


// View student profile
function viewStudent(roll) {

    const student = students.find(function(student) {
        return student.roll === roll;
    });

    if (!student) return;

    document.getElementById("profileName").textContent = student.name;
    document.getElementById("profileRoll").textContent = student.roll;
    document.getElementById("profileCourse").textContent = student.course;

    const profileAdmissionYear = document.getElementById("profileAdmissionYear");

    if (profileAdmissionYear) {
        profileAdmissionYear.textContent = student.admissionYear || "—";
    }

    document.getElementById("profileEmail").textContent = student.email;

    studentModal.style.display = "flex";
}


// Close profile popup
closeModal.addEventListener("click", function() {
    studentModal.style.display = "none";
});

studentModal.addEventListener("click", function(event) {

    if (event.target === studentModal) {
        studentModal.style.display = "none";
    }

});


// Export students to CSV
exportBtn.addEventListener("click", function() {

    const searchValue = searchInput.value.toLowerCase();

    // Get only the students matching the search
    let exportStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.roll.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue) ||
            String(student.admissionYear || "").includes(searchValue)
        );

    });


    // Apply the selected sorting order
    const sortValue = sortStudents.value;

    exportStudents.sort(function(a, b) {

        if (sortValue === "az") {
            return a.name.localeCompare(b.name);
        }

        if (sortValue === "za") {
            return b.name.localeCompare(a.name);
        }

        if (sortValue === "rollAsc") {
            return a.roll.localeCompare(b.roll, undefined, {
                numeric: true
            });
        }

        if (sortValue === "rollDesc") {
            return b.roll.localeCompare(a.roll, undefined, {
                numeric: true
            });
        }

        if (sortValue === "admissionAsc") {
            return Number(a.admissionYear || 0) -
                   Number(b.admissionYear || 0);
        }

        if (sortValue === "admissionDesc") {
            return Number(b.admissionYear || 0) -
                   Number(a.admissionYear || 0);
        }

        if (sortValue === "recent") {
            return students.indexOf(b) - students.indexOf(a);
        }

        return 0;
    });


    if (exportStudents.length === 0) {
        alert("No matching students to export!");
        return;
    }

    let csv = "Name,Roll Number,Course,Year of Admission,Email\n";

    exportStudents.forEach(function(student) {

        const values = [
            student.name,
            student.roll,
            student.course,
            student.admissionYear || "",
            student.email
        ];

        csv += values.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",") + "\n";

    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Student_Records.csv";

    link.click();

    URL.revokeObjectURL(link.href);

});


// Open CSV file picker
importBtn.addEventListener("click", function() {
    importFile.click();
});


// Import students from CSV
importFile.addEventListener("change", function() {

    const file = importFile.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(event) {

        const rows = event.target.result.trim().split(/\r?\n/);

        let importedCount = 0;

        rows.slice(1).forEach(function(row) {

            const columns = row.match(/(".*?"|[^,]+)(?=,|$)/g);

            if (!columns || columns.length < 4) return;

            const values = columns.map(function(value) {
                return value.replace(/^"|"$/g, "").replace(/""/g, '"');
            });

            const name = values[0].trim();
            const roll = values[1].trim();
            const course = values[2].trim();

            let admissionYear = "";
            let email = "";

            // Support both old and new CSV files
            if (values.length >= 5) {
                admissionYear = values[3].trim();
                email = values[4].trim();
            } else {
                email = values[3].trim();
            }

            if (!name || !roll || !course || !email) return;

            const duplicate = students.some(function(student) {
                return student.roll.toLowerCase() === roll.toLowerCase();
            });

            if (!duplicate) {

                students.push({
                    name: name,
                    roll: roll,
                    course: course,
                    admissionYear: admissionYear,
                    email: email
                });

                importedCount++;
            }

        });

        saveStudents();
        displayStudents();

        alert(importedCount + " student(s) imported successfully!");

        importFile.value = "";
    };

    reader.readAsText(file);
});


// Clear all students
clearAllBtn.addEventListener("click", function() {

    if (students.length === 0) {
        alert("There are no student records to clear!");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to delete ALL student records? This cannot be undone."
    );

    if (confirmClear) {

        students = [];
        localStorage.removeItem("students");
        editRoll = null;

        studentForm.reset();
        submitBtn.textContent = "Add Student";
        cancelBtn.style.display = "none";

        displayStudents();

        alert("All student records have been cleared!");
    }

});


// Initial display
displayStudents();