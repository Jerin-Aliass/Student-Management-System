# 🎓 StudentHub – Student Management System

A responsive, browser-based Student Management System built using **HTML, CSS, and JavaScript**.

### 🌐 Live Demo
**[Visit StudentHub](https://jerin-aliass.github.io/Student-Management-System/)**

### 📂 Source Code
**[View GitHub Repository](https://github.com/Jerin-Aliass/Student-Management-System)**

## 📌 Project Overview

StudentHub is a frontend web development project designed to simplify basic student record management. It allows users to add, update, delete, search, sort, filter, and view student information through an interactive dashboard.

The project focuses on practical JavaScript concepts, responsive web design, DOM manipulation, and browser-based data storage.

## ✨ Features

### 📊 Dashboard
- Displays total registered students.
- Shows the total number of courses.
- Displays recently added students.
- Visualises student statistics using interactive charts.
- Course-wise student distribution.
- Admission-year statistics.
- Gender distribution.

### 👨‍🎓 Student Management
- Add new student records.
- Automatically generate roll numbers.
- Edit existing student information.
- Delete individual student records.
- View detailed student profiles.
- Search students by name, roll number, or course.
- Sort records using different criteria.

### 📁 Data Management
- Import student records from CSV files.
- Export student records to CSV.
- Clear all student records.
- Store student information using browser Local Storage.

### 🔍 Advanced Student Filtering
- Filter by student name.
- Filter by roll number or roll-number range.
- Filter by course.
- Filter by gender.
- Filter by individual admission year or year range.
- Export filtered results.

### 📱 Responsive User Interface
- Responsive desktop, tablet, and mobile layouts.
- Collapsible desktop sidebar.
- Mobile slide-out navigation.
- Interactive interface with Font Awesome icons.
- Student record tables with pagination.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| Chart.js | Data visualisation |
| Font Awesome | Icons |
| Local Storage | Browser-based data persistence |

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Jerin-Aliass/Student-Management-System.git
```

### 2. Open the Project

Navigate to the downloaded project folder.

### 3. Run the Application

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

## 💾 Data Storage

StudentHub uses the browser's **Local Storage API** to save student records.

- No backend server is currently required.
- Data remains available in the same browser after refreshing the page.
- Records are not automatically shared between different browsers or devices.

Users can export student records as CSV files for backup purposes.

## ⚠️ Project Limitations

StudentHub is currently a frontend-only application and has the following limitations:

1. **No Backend Integration:** The application does not currently use a server-side application or API.
2. **No Online Database:** Student records are stored locally in the browser instead of a central database.
3. **Browser-Specific Storage:** Data is not automatically synchronised across different browsers or devices.
4. **No Authentication:** There is currently no login system or role-based access control.
5. **No Multi-User Support:** Multiple users cannot access and manage a shared student database.
6. **Local Data Dependency:** Clearing browser storage may result in data loss if no CSV backup exists.
7. **CSV Format Requirements:** Imported CSV files must follow the structure supported by the application.
8. **External Dependencies:** Chart.js and Font Awesome use external CDN resources and may not load without an internet connection.

## 🔮 Future Improvements

Possible enhancements for future versions include:

- Backend development and database integration.
- User authentication and role-based access.
- Cloud-based data storage.
- Data synchronisation across devices.
- Improved backup and recovery functionality.
- Advanced analytics and reporting.
- Enhanced data security and validation.

## 🎯 Learning Objectives

This project helped develop practical knowledge of:

- HTML page structuring.
- CSS styling and responsive layouts.
- JavaScript DOM manipulation.
- Event handling.
- Form validation.
- CRUD operations.
- Local Storage API.
- Array methods and data manipulation.
- Searching, sorting, and filtering.
- CSV file handling.
- Chart.js integration.
- Git and GitHub.

## 👨‍💻 Developer

**Jerin Alias**

StudentHub – Student Management System

Developed as a frontend web development learning project.

## 📄 License

This project is currently intended for educational and portfolio purposes.