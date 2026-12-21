// ==========================================
// STUDENTHUB - STUDENT MANAGEMENT SYSTEM
// ==========================================


// GET HTML ELEMENTS

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const courseInput = document.getElementById("course");
const genderInput = document.getElementById("gender");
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


// FILTER ELEMENTS

const filterName = document.getElementById("filterName");

const filterRollMode = document.getElementById("filterRollMode");
const rollRangeFields = document.getElementById("rollRangeFields");
const filterRollFrom = document.getElementById("filterRollFrom");
const filterRollTo = document.getElementById("filterRollTo");

const filterCourse = document.getElementById("filterCourse");
const courseOptions = document.getElementById("courseOptions");

const filterGender = document.getElementById("filterGender");

const filterYearMode = document.getElementById("filterYearMode");
const filterYearSingle = document.getElementById("filterYearSingle");
const filterYearFrom = document.getElementById("filterYearFrom");
const filterYearTo = document.getElementById("filterYearTo");

const yearSingleField = document.getElementById("yearSingleField");
const yearRangeFields = document.getElementById("yearRangeFields");

const applyFilters = document.getElementById("applyFilters");
const resetFilters = document.getElementById("resetFilters");

const filteredStudentList = document.getElementById("filteredStudentList");


// LOAD STUDENTS

let students = JSON.parse(localStorage.getItem("students")) || [];

let editRoll = null;
let filteredStudentsForExport = [];


// ==========================================
// NAVIGATION
// ==========================================

const navigationButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageId = button.dataset.page;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        navigationButtons.forEach(function(navButton) {
            navButton.classList.remove("active");
        });

        document.getElementById(pageId).classList.add("active");

        button.classList.add("active");

        if (pageId === "dashboardPage") {
            updateDashboard();
        }

        if (pageId === "filterPage") {
            updateCourseOptions();
        }

    });

});


// ==========================================
// SAVE STUDENTS
// ==========================================

function saveStudents() {

    localStorage.setItem("students", JSON.stringify(students));

}


// ==========================================
// ADD OR UPDATE STUDENT
// ==========================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const course = courseInput.value.trim();
    const gender = genderInput.value;
    const admissionYear = admissionYearInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !roll || !course || !gender || !admissionYear || !email) {

        alert("Please fill in all fields correctly!");
        return;

    }


    // CHECK DUPLICATE ROLL NUMBER

    const duplicate = students.find(function(student) {

        return (
            String(student.roll).toLowerCase() === roll.toLowerCase() &&
            String(student.roll) !== String(editRoll)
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
        gender: gender,
        admissionYear: admissionYear,
        email: email
    };


    if (editRoll === null) {

        students.push(student);

    } else {

        const index = students.findIndex(function(student) {
            return String(student.roll) === String(editRoll);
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
    updateDashboard();
    updateCourseOptions();
    displayFilteredStudents();

});


// ==========================================
// EDIT STUDENT
// ==========================================

function editStudent(roll) {

    const student = students.find(function(student) {
        return String(student.roll) === String(roll);
    });

    if (!student) return;

    nameInput.value = student.name;
    rollInput.value = student.roll;
    courseInput.value = student.course;
    genderInput.value = student.gender || "";
    admissionYearInput.value = student.admissionYear || "";
    emailInput.value = student.email;

    editRoll = roll;

    submitBtn.textContent = "Update Student";
    cancelBtn.style.display = "inline-block";

    document.querySelector('[data-page="studentsPage"]').click();

    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ==========================================
// CANCEL EDIT
// ==========================================

function cancelEdit() {

    editRoll = null;

    studentForm.reset();

    submitBtn.textContent = "Add Student";
    cancelBtn.style.display = "none";

}

cancelBtn.addEventListener("click", cancelEdit);


// ==========================================
// DELETE STUDENT
// ==========================================

function deleteStudent(roll) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(function(student) {
        return String(student.roll) !== String(roll);
    });

    saveStudents();

    displayStudents();
    updateDashboard();
    updateCourseOptions();
    displayFilteredStudents();

}


// ==========================================
// SEARCH AND SORT
// ==========================================

searchInput.addEventListener("input", displayStudents);

sortStudents.addEventListener("change", displayStudents);


// ==========================================
// SORTING FUNCTION
// ==========================================

function sortStudentRecords(records) {

    const sortValue = sortStudents.value;

    records.sort(function(a, b) {

        if (sortValue === "az") {
            return String(a.name).localeCompare(String(b.name));
        }

        if (sortValue === "za") {
            return String(b.name).localeCompare(String(a.name));
        }

        if (sortValue === "rollAsc") {
            return String(a.roll).localeCompare(String(b.roll), undefined, {
                numeric: true
            });
        }

        if (sortValue === "rollDesc") {
            return String(b.roll).localeCompare(String(a.roll), undefined, {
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

    return records;

}


// ==========================================
// DISPLAY STUDENTS
// ==========================================

function displayStudents() {

    studentList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    let filteredStudents = students.filter(function(student) {

        return (
            String(student.name).toLowerCase().includes(searchValue) ||
            String(student.roll).toLowerCase().includes(searchValue) ||
            String(student.course).toLowerCase().includes(searchValue) ||
            String(student.admissionYear || "").includes(searchValue)
        );

    });

    sortStudentRecords(filteredStudents);


    if (filteredStudents.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="7" style="padding:30px;text-align:center;">
                    No student records found.
                </td>
            </tr>
        `;

        return;

    }


    filteredStudents.forEach(function(student) {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.course,
            student.gender || "—",
            student.admissionYear || "—",
            student.email
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });


        const actionCell = document.createElement("td");


        // VIEW BUTTON

        const viewBtn = document.createElement("button");

        viewBtn.textContent = "View";
        viewBtn.className = "view-btn";
        viewBtn.type = "button";

        viewBtn.addEventListener("click", function() {
            viewStudent(student.roll);
        });


        // EDIT BUTTON

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.type = "button";

        editBtn.addEventListener("click", function() {
            editStudent(student.roll);
        });


        // DELETE BUTTON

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

        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

}


// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    totalStudents.textContent = students.length;

    const courses = new Set(
        students.map(function(student) {
            return String(student.course).trim().toLowerCase();
        })
    );

    totalCourses.textContent = courses.size;

    displayRecentStudents();

}


// ==========================================
// RECENT STUDENTS
// ==========================================

function displayRecentStudents() {

    recentStudents.innerHTML = "";

    const recent = students.slice(-3).reverse();

    recent.forEach(function(student) {

        const item = document.createElement("li");

        item.textContent = student.name + " - " + student.course;

        recentStudents.appendChild(item);

    });

}


// ==========================================
// VIEW STUDENT PROFILE
// ==========================================

function viewStudent(roll) {

    const student = students.find(function(student) {
        return String(student.roll) === String(roll);
    });

    if (!student) return;

    document.getElementById("profileName").textContent = student.name;
    document.getElementById("profileRoll").textContent = student.roll;
    document.getElementById("profileCourse").textContent = student.course;

    document.getElementById("profileGender").textContent =
        student.gender || "—";

    document.getElementById("profileAdmissionYear").textContent =
        student.admissionYear || "—";

    document.getElementById("profileEmail").textContent = student.email;

    studentModal.style.display = "flex";

}


// CLOSE PROFILE

closeModal.addEventListener("click", function() {

    studentModal.style.display = "none";

});

studentModal.addEventListener("click", function(event) {

    if (event.target === studentModal) {
        studentModal.style.display = "none";
    }

});


// ==========================================
// EXPORT FILTERED STUDENTS TO CSV
// ==========================================

exportBtn.addEventListener("click", function() {

    if (filteredStudentsForExport.length === 0) {

        alert("No filtered student records available to export!");
        return;

    }

    let csv = "Name,Roll Number,Course,Gender,Year of Admission,Email\n";

    filteredStudentsForExport.forEach(function(student) {

        const values = [
            student.name,
            student.roll,
            student.course,
            student.gender || "",
            student.admissionYear || "",
            student.email
        ];

        csv += values.map(function(value) {

            return `"${String(value).replace(/"/g, '""')}"`;

        }).join(",") + "\n";

    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Filtered_Student_Records.csv";

    link.click();

    URL.revokeObjectURL(link.href);

    alert("Filtered student records exported successfully!");

});


// ==========================================
// CSV READER
// ==========================================

function parseCSVRow(row) {

    const values = [];

    let currentValue = "";
    let insideQuotes = false;

    for (let i = 0; i < row.length; i++) {

        const character = row[i];

        if (character === '"') {

            if (insideQuotes && row[i + 1] === '"') {

                currentValue += '"';
                i++;

            } else {

                insideQuotes = !insideQuotes;

            }

        } else if (character === "," && !insideQuotes) {

            values.push(currentValue);
            currentValue = "";

        } else {

            currentValue += character;

        }

    }

    values.push(currentValue);

    return values;

}


// ==========================================
// IMPORT STUDENTS FROM CSV
// ==========================================

importBtn.addEventListener("click", function() {

    importFile.click();

});


importFile.addEventListener("change", function() {

    const file = importFile.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(event) {

        const rows = event.target.result
            .replace(/^\uFEFF/, "")
            .trim()
            .split(/\r?\n/);

        let importedCount = 0;


        rows.slice(1).forEach(function(row) {

            if (!row.trim()) return;

            const values = parseCSVRow(row);

            if (values.length < 4) return;


            const name = values[0].trim();
            const roll = values[1].trim();
            const course = values[2].trim();

            let gender = "";
            let admissionYear = "";
            let email = "";


            if (values.length >= 6) {

                gender = values[3].trim();
                admissionYear = values[4].trim();
                email = values[5].trim();

            } else if (values.length === 5) {

                admissionYear = values[3].trim();
                email = values[4].trim();

            } else {

                email = values[3].trim();

            }


            if (!name || !roll || !course || !email) return;


            const duplicate = students.some(function(student) {

                return String(student.roll).toLowerCase() ===
                       roll.toLowerCase();

            });


            if (!duplicate) {

                students.push({
                    name: name,
                    roll: roll,
                    course: course,
                    gender: gender,
                    admissionYear: admissionYear,
                    email: email
                });

                importedCount++;

            }

        });


        saveStudents();

        displayStudents();
        updateDashboard();
        updateCourseOptions();
        displayFilteredStudents();

        alert(importedCount + " student(s) imported successfully!");

        importFile.value = "";

    };

    reader.readAsText(file);

});


// ==========================================
// CLEAR ALL STUDENTS
// ==========================================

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

        saveStudents();

        editRoll = null;

        studentForm.reset();

        submitBtn.textContent = "Add Student";
        cancelBtn.style.display = "none";

        displayStudents();
        updateDashboard();
        updateCourseOptions();
        displayFilteredStudents();

        alert("All student records have been cleared!");

    }

});


// ==========================================
// UPDATE COURSE FILTER OPTIONS
// ==========================================

function updateCourseOptions() {

    courseOptions.innerHTML = "";

    const courses = [...new Set(
        students.map(function(student) {
            return String(student.course).trim();
        })
    )];

    courses.sort();

    courses.forEach(function(course) {

        const option = document.createElement("option");

        option.value = course;

        courseOptions.appendChild(option);

    });

}


// ==========================================
// ROLL NUMBER RANGE SHOW / HIDE
// ==========================================

function updateRollRangeVisibility() {

    if (filterRollMode.value === "range") {

        rollRangeFields.style.display = "grid";

    } else {

        rollRangeFields.style.display = "none";

        filterRollFrom.value = "";
        filterRollTo.value = "";

    }

}

filterRollMode.addEventListener("change", function() {

    updateRollRangeVisibility();

});


// ==========================================
// ADMISSION YEAR SHOW / HIDE
// ==========================================

function updateYearVisibility() {

    // Hide both sections first

    yearSingleField.style.display = "none";
    yearRangeFields.style.display = "none";


    // INDIVIDUAL YEAR

    if (filterYearMode.value === "single") {

        yearSingleField.style.display = "block";

        filterYearFrom.value = "";
        filterYearTo.value = "";

    }


    // YEAR RANGE

    else if (filterYearMode.value === "range") {

        yearRangeFields.style.display = "grid";

        filterYearSingle.value = "";

    }


    // ALL ADMISSION YEARS

    else {

        filterYearSingle.value = "";
        filterYearFrom.value = "";
        filterYearTo.value = "";

    }

}


// LISTEN FOR ADMISSION YEAR OPTION CHANGES

filterYearMode.addEventListener("change", function() {

    updateYearVisibility();

});


// ==========================================
// ADVANCED STUDENT FILTERING
// ==========================================

applyFilters.addEventListener("click", function() {

    displayFilteredStudents();

});


function displayFilteredStudents() {

    filteredStudentList.innerHTML = "";

    const nameValue = filterName.value.trim().toLowerCase();

    const courseValue = filterCourse.value.trim().toLowerCase();

    const genderValue = filterGender.value;

    const rollMode = filterRollMode.value;

    const yearMode = filterYearMode.value;


    // VALIDATE ROLL RANGE

    if (rollMode === "range") {

        const from = filterRollFrom.value.trim();
        const to = filterRollTo.value.trim();

        if (
            !from ||
            !to ||
            !/^\d+$/.test(from) ||
            !/^\d+$/.test(to) ||
            Number(from) > Number(to)
        ) {

            alert("Please enter a valid roll number range.");
            return;

        }

    }


    // VALIDATE INDIVIDUAL YEAR

    if (yearMode === "single") {

        const year = Number(filterYearSingle.value);

        if (
            !filterYearSingle.value ||
            !Number.isInteger(year) ||
            year < 2000 ||
            year > 2099
        ) {

            alert("Please enter a valid admission year.");
            return;

        }

    }


    // VALIDATE YEAR RANGE

    if (yearMode === "range") {

        const from = Number(filterYearFrom.value);
        const to = Number(filterYearTo.value);

        if (
            !filterYearFrom.value ||
            !filterYearTo.value ||
            !Number.isInteger(from) ||
            !Number.isInteger(to) ||
            from < 2000 ||
            to > 2099 ||
            from > to
        ) {

            alert("Please enter a valid admission year range.");
            return;

        }

    }


    // APPLY FILTERS

    let results = students.filter(function(student) {

        // NAME FILTER

        const matchesName =
            String(student.name).toLowerCase().includes(nameValue);


        // COURSE FILTER

        const matchesCourse =
            courseValue === "" ||
            String(student.course).toLowerCase() === courseValue;


        // GENDER FILTER

        const matchesGender =
            genderValue === "" ||
            student.gender === genderValue;


        // ROLL FILTER

        let matchesRoll = true;

        if (rollMode === "range") {

            const rollNumber = Number(student.roll);

            matchesRoll =
                /^\d+$/.test(String(student.roll)) &&
                rollNumber >= Number(filterRollFrom.value) &&
                rollNumber <= Number(filterRollTo.value);

        }


        // ADMISSION YEAR FILTER

        let matchesYear = true;

        if (yearMode === "single") {

            matchesYear =
                Number(student.admissionYear) ===
                Number(filterYearSingle.value);

        }

        else if (yearMode === "range") {

            const year = Number(student.admissionYear);

            matchesYear =
                year >= Number(filterYearFrom.value) &&
                year <= Number(filterYearTo.value);

        }


        return (
            matchesName &&
            matchesCourse &&
            matchesGender &&
            matchesRoll &&
            matchesYear
        );

    });


    // SAVE FILTERED RESULTS FOR EXPORT

filteredStudentsForExport = [...results];


// DISPLAY RESULTS

if (results.length === 0) {

        filteredStudentList.innerHTML = `
            <tr>
                <td colspan="6" style="padding:30px;text-align:center;">
                    No matching students found.
                </td>
            </tr>
        `;

        return;

    }


    results.forEach(function(student) {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.course,
            student.gender || "—",
            student.admissionYear || "—",
            student.email
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        filteredStudentList.appendChild(row);

    });

}


// ==========================================
// RESET FILTERS
// ==========================================

resetFilters.addEventListener("click", function() {

    filterName.value = "";

    filterRollMode.value = "all";

    filterRollFrom.value = "";
    filterRollTo.value = "";

    updateRollRangeVisibility();

    filterCourse.value = "";

    filterGender.value = "";


    // RESET ADMISSION YEAR

    filterYearMode.value = "all";

    filterYearSingle.value = "";
    filterYearFrom.value = "";
    filterYearTo.value = "";

    updateYearVisibility();


    // DISPLAY ALL STUDENTS

    displayFilteredStudents();

});


// ==========================================
// INITIAL DISPLAY
// ==========================================

updateRollRangeVisibility();

updateYearVisibility();

displayStudents();

updateDashboard();

updateCourseOptions();

displayFilteredStudents();
// ==========================================
// SIDEBAR OPEN AND CLOSE
// ==========================================

const sidebarToggle = document.getElementById("sidebarToggle");
const appLayout = document.querySelector(".app-layout");

sidebarToggle.addEventListener("click", function() {

    appLayout.classList.toggle("sidebar-closed");

});