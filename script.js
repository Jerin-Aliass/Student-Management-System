// ==========================================
// STUDENTHUB - STUDENT MANAGEMENT SYSTEM
// ==========================================


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const studentForm = document.getElementById("studentForm");
const rollInput = document.getElementById("roll");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const nameInput = document.getElementById("name");
const courseInput = document.getElementById("course");
const genderInput = document.getElementById("gender");
const admissionYearInput = document.getElementById("admissionYear");
const emailInput = document.getElementById("email");

// Disable browser validation popups
studentForm.noValidate = true;

// Prevent future admission years
const currentYear = new Date().getFullYear();
admissionYearInput.max = currentYear;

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


// ==========================================
// MAIN PAGINATION
// ==========================================

const pageInfo = document.getElementById("pageInfo");
const prevPageBtn = document.getElementById("prevPage");
const nextPageBtn = document.getElementById("nextPage");
const pageNumbers = document.getElementById("pageNumbers");

const studentsPerPage = 10;
let currentPage = 1;


// ==========================================
// FILTER ELEMENTS
// ==========================================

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


// FILTER PAGINATION

const filterPageInfo = document.getElementById("filterPageInfo");
const filterPrevPageBtn = document.getElementById("filterPrevPage");
const filterNextPageBtn = document.getElementById("filterNextPage");
const filterPageNumbers = document.getElementById("filterPageNumbers");

const filteredStudentsPerPage = 20;
let currentFilterPage = 1;


// ==========================================
// LOAD STUDENTS
// ==========================================

let students = JSON.parse(localStorage.getItem("students")) || [];

let editRoll = null;
let filteredStudentsForExport = [];
// AUTOMATIC ROLL NUMBER GENERATION

function generateRollNumber() {
    const numericRollNumbers = students
        .map(student => Number(student.roll))
        .filter(roll => Number.isSafeInteger(roll) && roll > 0);

    const nextRoll = Math.max(0, ...numericRollNumbers) + 1;

    return String(nextRoll);
}

// Assign initial roll number
rollInput.value = generateRollNumber();


// DASHBOARD CHART VARIABLES

Chart.defaults.animation.duration = 1200;
Chart.defaults.animation.easing = "easeOutQuart";

let courseChart = null;
let admissionChart = null;
let genderChart = null;


// ==========================================
// INLINE FORM VALIDATION
// ==========================================

const formInputs = [
    nameInput,
    rollInput,
    courseInput,
    genderInput,
    admissionYearInput,
    emailInput
];


function showFieldError(input, message) {

    const errorElement = document.getElementById(input.id + "Error");

    errorElement.textContent = message;

    input.classList.remove("valid", "invalid");

    if (message) {

        input.classList.add("invalid");

    } else {

        input.classList.add("valid");

    }

}


// CLEAR ALL VALIDATION STYLES

function clearFormValidation() {

    formInputs.forEach(function(input) {

        input.classList.remove("valid", "invalid");

        const errorElement = document.getElementById(input.id + "Error");

        errorElement.textContent = "";

    });

}


// VALIDATE INDIVIDUAL FIELD

function validateStudentField(input) {

    const value = input.value.trim();

    let error = "";

    if (input === nameInput) {

        if (!value) {
            error = "Student name is required.";
        } else if (value.length < 3) {
            error = "Name must contain at least 3 characters.";
        }

    }

    else if (input === rollInput) {

        if (!value) {

            error = "Roll number is required.";

        

            const duplicate = students.find(function(student) {

                return (
                    String(student.roll).toLowerCase() === value.toLowerCase() &&
                    String(student.roll) !== String(editRoll)
                );

            });

            if (duplicate) {
                error = "A student with this roll number already exists.";
            }

        }

    }

    else if (input === courseInput) {

        if (!value) {
            error = "Course is required.";
        } else if (value.length < 2) {
            error = "Course must contain at least 2 characters.";
        }

    }

    else if (input === genderInput) {

        if (!value) {
            error = "Please select a gender.";
        }

    }

    else if (input === admissionYearInput) {

        const year = Number(value);

        if (!value) {

            error = "Admission year is required.";

        } else if (
            !/^\d{4}$/.test(value) ||
            year < 2000 ||
            year > currentYear
        ) {

            error = "Enter a valid year between 2000 and " + currentYear + ".";

        }

    }

    else if (input === emailInput) {

        if (!value) {

            error = "Email address is required.";

        } else if (!input.validity.valid) {

            error = "Please enter a valid email address.";

        }

    }

    showFieldError(input, error);

    return error === "";

}


// UPDATE VALIDATION WHILE TYPING

formInputs.forEach(function(input) {

    input.addEventListener("input", function() {

        if (input.classList.contains("invalid")) {
            validateStudentField(input);
        }

    });

    input.addEventListener("change", function() {

        if (input.classList.contains("invalid")) {
            validateStudentField(input);
        }

    });

});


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

    replayDashboardAnimations();

    animateCounter(totalStudents, students.length);

    const courses = new Set(
        students.map(student =>
            String(student.course).trim().toLowerCase()
        )
    );

    animateCounter(totalCourses, courses.size);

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

    // VALIDATE ALL FIELDS

    let isValid = true;

    formInputs.forEach(function(input) {

        const fieldIsValid = validateStudentField(input);

        if (!fieldIsValid) {
            isValid = false;
        }

    });

    // STOP IF ANY FIELD IS INVALID

    if (!isValid) {

        const firstInvalidField = studentForm.querySelector(".invalid");

        if (firstInvalidField) {
            firstInvalidField.focus();
        }

        return;

    }

    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const course = courseInput.value.trim();
    const gender = genderInput.value;
    const admissionYear = admissionYearInput.value.trim();
    const email = emailInput.value.trim();


    // CREATE STUDENT OBJECT

    const student = {
        name: name,
        roll: roll,
        course: course,
        gender: gender,
        admissionYear: admissionYear,
        email: email
    };


    // ADD OR UPDATE STUDENT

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


    // SAVE AND REFRESH

    saveStudents();

    studentForm.reset();

// Generate the next available roll number
rollInput.value = generateRollNumber();

clearFormValidation();

    submitBtn.textContent = "Add Student";
    cancelBtn.style.display = "none";

    currentPage = 1;
    currentFilterPage = 1;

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

    clearFormValidation();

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

    // Generate the next available roll number
    rollInput.value = generateRollNumber();

    clearFormValidation();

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

searchInput.addEventListener("input", function() {

    currentPage = 1;
    displayStudents();

});

sortStudents.addEventListener("change", function() {

    currentPage = 1;
    displayStudents();

});


// ==========================================
// MAIN PAGINATION FUNCTIONS
// ==========================================

function updatePagination(totalStudentsCount) {

    const totalPages = Math.ceil(
        totalStudentsCount / studentsPerPage
    );

    if (totalStudentsCount === 0) {

        pageInfo.textContent = "Showing 0 students";

    } else {

        const start = (currentPage - 1) * studentsPerPage + 1;

        const end = Math.min(
            currentPage * studentsPerPage,
            totalStudentsCount
        );

        pageInfo.textContent =
            "Showing " + start + "–" + end +
            " of " + totalStudentsCount + " students";

    }

    prevPageBtn.disabled = currentPage <= 1;

    nextPageBtn.disabled =
        currentPage >= totalPages || totalPages === 0;

    pageNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const pageButton = document.createElement("button");

        pageButton.type = "button";
        pageButton.textContent = i;
        pageButton.className = "page-number";

        if (i === currentPage) {
            pageButton.classList.add("active");
        }

        pageButton.addEventListener("click", function() {

            currentPage = i;
            displayStudents();

        });

        pageNumbers.appendChild(pageButton);

    }

}


prevPageBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;
        displayStudents();

    }

});


nextPageBtn.addEventListener("click", function() {

    currentPage++;
    displayStudents();

});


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
// DISPLAY STUDENTS WITH PAGINATION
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

    const totalPages = Math.ceil(
        filteredStudents.length / studentsPerPage
    );

    if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
    }

    if (filteredStudents.length === 0) {

        studentList.innerHTML = `
            <tr>
                <td colspan="7" style="padding:30px;text-align:center;">
                    No student records found.
                </td>
            </tr>
        `;

        updatePagination(0);
        return;

    }

    const startIndex = (currentPage - 1) * studentsPerPage;

    const currentStudents = filteredStudents.slice(
        startIndex,
        startIndex + studentsPerPage
    );

    currentStudents.forEach(function(student) {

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

        const viewBtn = document.createElement("button");

        viewBtn.textContent = "View";
        viewBtn.className = "view-btn";
        viewBtn.type = "button";

        viewBtn.addEventListener("click", function() {
            viewStudent(student.roll);
        });


        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.type = "button";

        editBtn.addEventListener("click", function() {
            editStudent(student.roll);
        });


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

    updatePagination(filteredStudents.length);

}


// ==========================================
// DASHBOARD CHARTS
// ==========================================

function updateDashboardCharts() {

    if (typeof Chart === "undefined") {
        console.error("Chart.js is not loaded!");
        return;
    }


    // STUDENTS BY COURSE - BAR CHART

    const courseCounts = {};

    students.forEach(function(student) {

        const course = String(student.course || "").trim();

        if (!course) return;

        const key = course.toLowerCase();

        if (!courseCounts[key]) {

            courseCounts[key] = {
                name: course,
                count: 0
            };

        }

        courseCounts[key].count++;

    });

    const courseLabels = Object.values(courseCounts).map(
        item => item.name
    );

    const courseData = Object.values(courseCounts).map(
        item => item.count
    );


    if (!courseChart) {

        courseChart = new Chart(
            document.getElementById("courseChart"),
            {
                type: "bar",

                data: {
                    labels: courseLabels,

                    datasets: [{
                        label: "Number of Students",
                        data: courseData,
                        backgroundColor: "#3b82f6",
                        borderRadius: 8,
                        maxBarThickness: 55
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {
                            display: false
                        }
                    },

                    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            }
                        }
                    }
                }
            }
        );

    } else {

        courseChart.data.labels = courseLabels;
        courseChart.data.datasets[0].data = courseData;

        courseChart.update();

    }


    // ADMISSIONS BY YEAR - LINE CHART

    const yearCounts = {};

    students.forEach(function(student) {

        const year = String(student.admissionYear || "").trim();

        if (!/^\d{4}$/.test(year)) return;

        yearCounts[year] = (yearCounts[year] || 0) + 1;

    });

    const admissionLabels = Object.keys(yearCounts).sort(
        (a, b) => Number(a) - Number(b)
    );

    const admissionData = admissionLabels.map(
        year => yearCounts[year]
    );


    if (!admissionChart) {

        admissionChart = new Chart(
            document.getElementById("admissionChart"),
            {
                type: "line",

                data: {
                    labels: admissionLabels,

                    datasets: [{
                        label: "Admissions",
                        data: admissionData,
                        borderColor: "#2563eb",
                        backgroundColor: "rgba(37, 99, 235, 0.12)",
                        borderWidth: 3,
                        tension: 0.35,
                        fill: true,
                        pointRadius: 5,
                        pointBackgroundColor: "#2563eb"
                    }]
                },

               options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
        legend: {
            display: false
        }
    },

    scales: {
                        y: {
                            beginAtZero: true,

                            ticks: {
                                precision: 0
                            }
                        }
                    }
                }
            }
        );

    } else {

        admissionChart.data.labels = admissionLabels;
        admissionChart.data.datasets[0].data = admissionData;

        admissionChart.update();

    }


    // GENDER DISTRIBUTION - DOUGHNUT CHART

    const genderCounts = {
        Male: 0,
        Female: 0,
        Other: 0,
        Unknown: 0
    };

    students.forEach(function(student) {

        const gender = String(student.gender || "")
            .trim()
            .toLowerCase();

        if (gender === "male") {

            genderCounts.Male++;

        } else if (gender === "female") {

            genderCounts.Female++;

        } else if (gender === "other") {

            genderCounts.Other++;

        } else {

            genderCounts.Unknown++;

        }

    });

    const genderLabels = ["Male", "Female", "Other", "Unknown"];

    const genderData = [
        genderCounts.Male,
        genderCounts.Female,
        genderCounts.Other,
        genderCounts.Unknown
    ];


    if (!genderChart) {

        genderChart = new Chart(
            document.getElementById("genderChart"),
            {
                type: "doughnut",

                data: {
                    labels: genderLabels,

                    datasets: [{
                        data: genderData,

                        backgroundColor: [
                            "#3b82f6",
                            "#ec4899",
                            "#8b5cf6",
                            "#94a3b8"
                        ],

                        borderWidth: 3,
                        borderColor: "#ffffff"
                    }]
                },

                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: "65%",

                    plugins: {
                        legend: {
                            position: "bottom"
                        }
                    }
                }
            }
        );

    } else {

        genderChart.data.datasets[0].data = genderData;

        genderChart.update();

    }

}

// ==========================================
// REPLAY DASHBOARD CHART ANIMATIONS
// ==========================================

function replayDashboardAnimations() {

    [courseChart, admissionChart, genderChart].forEach(function(chart) {

        if (chart) {
            chart.reset();
            chart.update();
        }

    });

}
// ==========================================
// ANIMATE DASHBOARD COUNTERS
// ==========================================

function animateCounter(element, target) {

    const duration = 1000;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        element.textContent = Math.floor(target * easedProgress);

        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            element.textContent = target;

        }

    }

    element.textContent = "0";

    requestAnimationFrame(updateCounter);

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

    updateDashboardCharts();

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


// CLOSE PROFILE MODAL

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
        let failedCount = 0;

        const errors = [];

        const importedRolls = new Set(
            students.map(student =>
                String(student.roll).toLowerCase()
            )
        );

        rows.slice(1).forEach(function(row, index) {

            if (!row.trim()) return;

            const rowNumber = index + 2;
            const values = parseCSVRow(row);

            const name = (values[0] || "").trim();
            const roll = (values[1] || "").trim();
            const course = (values[2] || "").trim();

            let gender = "";
            let admissionYear = "";
            let email = "";

            if (values.length >= 6) {

                gender = (values[3] || "").trim();
                admissionYear = (values[4] || "").trim();
                email = (values[5] || "").trim();

            } else if (values.length === 5) {

                admissionYear = (values[3] || "").trim();
                email = (values[4] || "").trim();

            } else {

                email = (values[3] || "").trim();

            }

            const rowErrors = [];

            // NAME VALIDATION

            if (!name) {
                rowErrors.push("Student name is missing");
            } else if (name.length < 3) {
                rowErrors.push("Student name must have at least 3 characters");
            }

            // ROLL VALIDATION

            if (!roll) {
                rowErrors.push("Roll number is missing");
            } else if (roll.length < 2) {
                rowErrors.push("Roll number is too short");
            }

            // COURSE VALIDATION

            if (!course) {
                rowErrors.push("Course is missing");
            } else if (course.length < 2) {
                rowErrors.push("Course must have at least 2 characters");
            }

            // EMAIL VALIDATION

            if (!email) {
                rowErrors.push("Email is missing");
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                rowErrors.push("Invalid email address");
            }

            // ADMISSION YEAR VALIDATION

            if (admissionYear) {

                const year = Number(admissionYear);

                if (
                    !/^\d{4}$/.test(admissionYear) ||
                    year < 2000 ||
                    year > new Date().getFullYear()
                ) {
                    rowErrors.push("Invalid admission year");
                }

            }

            // DUPLICATE ROLL NUMBER CHECK

            const rollKey = roll.toLowerCase();

            if (roll && importedRolls.has(rollKey)) {
                rowErrors.push("Duplicate roll number");
            }

            // REJECT INVALID ROWS

            if (rowErrors.length > 0) {

                failedCount++;

                errors.push(
                    "Row " + rowNumber + ": " + rowErrors.join(", ")
                );

                return;

            }

            // ADD VALID STUDENT

            students.push({
                name: name,
                roll: roll,
                course: course,
                gender: gender,
                admissionYear: admissionYear,
                email: email
            });

            importedRolls.add(rollKey);

            importedCount++;

        });

        // SAVE AND REFRESH

        saveStudents();

        currentPage = 1;
        currentFilterPage = 1;

        displayStudents();
        updateDashboard();
        updateCourseOptions();
        displayFilteredStudents();

        // IMPORT SUMMARY

        let message =
            "IMPORT SUMMARY\n\n" +
            "Successfully imported: " + importedCount + "\n" +
            "Failed rows: " + failedCount;

        if (errors.length > 0) {

            message += "\n\nERROR DETAILS:\n\n" +
                errors.join("\n\n");

        }

        alert(message);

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

        clearFormValidation();

        submitBtn.textContent = "Add Student";
        cancelBtn.style.display = "none";

        currentPage = 1;
        currentFilterPage = 1;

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

    yearSingleField.style.display = "none";
    yearRangeFields.style.display = "none";

    if (filterYearMode.value === "single") {

        yearSingleField.style.display = "block";

        filterYearFrom.value = "";
        filterYearTo.value = "";

    } else if (filterYearMode.value === "range") {

        yearRangeFields.style.display = "grid";

        filterYearSingle.value = "";

    } else {

        filterYearSingle.value = "";
        filterYearFrom.value = "";
        filterYearTo.value = "";

    }

}


filterYearMode.addEventListener("change", function() {

    updateYearVisibility();

});


// ==========================================
// ADVANCED STUDENT FILTERING
// ==========================================

applyFilters.addEventListener("click", function() {

    currentFilterPage = 1;

    displayFilteredStudents();

});


// ==========================================
// DISPLAY FILTERED STUDENTS
// ==========================================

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

        const matchesName =
            String(student.name).toLowerCase().includes(nameValue);


        const matchesCourse =
            courseValue === "" ||
            String(student.course).toLowerCase() === courseValue;


        const matchesGender =
            genderValue === "" ||
            student.gender === genderValue;


        let matchesRoll = true;

        if (rollMode === "range") {

            const rollNumber = Number(student.roll);

            matchesRoll =
                /^\d+$/.test(String(student.roll)) &&
                rollNumber >= Number(filterRollFrom.value) &&
                rollNumber <= Number(filterRollTo.value);

        }


        let matchesYear = true;

        if (yearMode === "single") {

            matchesYear =
                Number(student.admissionYear) ===
                Number(filterYearSingle.value);

        } else if (yearMode === "range") {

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


    // KEEP ALL FILTERED RESULTS FOR CSV EXPORT

    filteredStudentsForExport = [...results];


    // CALCULATE FILTER PAGES

    const totalPages = Math.ceil(
        results.length / filteredStudentsPerPage
    );


    // KEEP CURRENT FILTER PAGE VALID

    if (currentFilterPage > totalPages) {

        currentFilterPage = Math.max(1, totalPages);

    }


    // NO RESULTS

    if (results.length === 0) {

        filteredStudentList.innerHTML = `
            <tr>
                <td colspan="6" style="padding:30px;text-align:center;">
                    No matching students found.
                </td>
            </tr>
        `;

        updateFilterPagination(0);

        return;

    }


    // GET CURRENT PAGE STUDENTS

    const startIndex =
        (currentFilterPage - 1) * filteredStudentsPerPage;

    const currentStudents = results.slice(
        startIndex,
        startIndex + filteredStudentsPerPage
    );


    // DISPLAY CURRENT PAGE

    currentStudents.forEach(function(student) {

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


    // UPDATE FILTER PAGINATION

    updateFilterPagination(results.length);

}


// ==========================================
// FILTER PAGINATION
// ==========================================

function updateFilterPagination(totalCount) {

    const totalPages = Math.ceil(
        totalCount / filteredStudentsPerPage
    );


    // UPDATE PAGE INFORMATION

    if (totalCount === 0) {

        filterPageInfo.textContent = "Showing 0 students";

    } else {

        const start =
            (currentFilterPage - 1) * filteredStudentsPerPage + 1;

        const end = Math.min(
            currentFilterPage * filteredStudentsPerPage,
            totalCount
        );

        filterPageInfo.textContent =
            "Showing " + start + "–" + end +
            " of " + totalCount + " students";

    }


    // PREVIOUS AND NEXT BUTTONS

    filterPrevPageBtn.disabled = currentFilterPage <= 1;

    filterNextPageBtn.disabled =
        currentFilterPage >= totalPages || totalPages === 0;


    // GENERATE PAGE NUMBERS

    filterPageNumbers.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const pageButton = document.createElement("button");

        pageButton.type = "button";
        pageButton.textContent = i;
        pageButton.className = "page-number";

        if (i === currentFilterPage) {

            pageButton.classList.add("active");

        }

        pageButton.addEventListener("click", function() {

            currentFilterPage = i;

            displayFilteredStudents();

        });

        filterPageNumbers.appendChild(pageButton);

    }

}


// FILTER PREVIOUS PAGE

filterPrevPageBtn.addEventListener("click", function() {

    if (currentFilterPage > 1) {

        currentFilterPage--;

        displayFilteredStudents();

    }

});


// FILTER NEXT PAGE

filterNextPageBtn.addEventListener("click", function() {

    currentFilterPage++;

    displayFilteredStudents();

});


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


    // RESET FILTER PAGINATION

    currentFilterPage = 1;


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
// RESPONSIVE SIDEBAR TOGGLE
// ==========================================

const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const appLayout = document.querySelector(".app-layout");

function isMobile() {
    return window.matchMedia("(max-width: 850px)").matches;
}

// HAMBURGER BUTTON
sidebarToggle.addEventListener("click", function() {

    if (isMobile()) {

        // Remove desktop collapsed mode
        appLayout.classList.remove("sidebar-closed");

        // Open or close mobile sidebar
        appLayout.classList.toggle("sidebar-open");

    } else {

        // Remove mobile slide-out mode
        appLayout.classList.remove("sidebar-open");

        // Collapse or expand desktop sidebar
        appLayout.classList.toggle("sidebar-closed");

    }

});

// CLOSE MOBILE SIDEBAR
function closeSidebar() {
    appLayout.classList.remove("sidebar-open");
}

// OVERLAY CLICK
sidebarOverlay.addEventListener("click", closeSidebar);

// NAVIGATION CLICK
navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (isMobile()) {
            closeSidebar();
        }

    });

});

// ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});

// CLEAN UP WHEN SCREEN SIZE CHANGES
window.addEventListener("resize", function() {

    appLayout.classList.remove("sidebar-open");
    appLayout.classList.remove("sidebar-closed");

});