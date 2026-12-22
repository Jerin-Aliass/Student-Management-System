# StudentHub – Student Management System

StudentHub is a browser-based Student Management System developed using HTML, CSS, and JavaScript. It provides a simple and user-friendly interface for managing student records, viewing student statistics, and filtering information.

This project was developed as a learning project to practise frontend web development and understand how JavaScript can be used to build interactive applications.

## Features

### 1. Dashboard
- Displays the total number of registered students.
- Shows the total number of courses.
- Displays recently added students.
- Provides visual analytics using charts.
- Shows course distribution, admission-year statistics, and gender distribution.

### 2. Student Management
- Add new student records.
- Automatically generate student roll numbers.
- Edit existing student information.
- Delete individual student records.
- View detailed student profiles.
- Search student records.
- Sort records by name, roll number, admission year, and recently added.

### 3. Data Management
- Import student records using CSV files.
- Export student records.
- Clear all stored student records.
- Save student information using browser Local Storage.

### 4. Advanced Filtering
- Filter students by name.
- Filter by roll number or roll-number range.
- Filter by course.
- Filter by gender.
- Filter by admission year or admission-year range.
- Export filtered student records.

### 5. User Interface
- Responsive layout for desktop, tablet, and mobile devices.
- Collapsible desktop sidebar.
- Mobile slide-out navigation.
- Interactive buttons and navigation.
- Student data tables with pagination.

## Technologies Used

- **HTML5** – Application structure.
- **CSS3** – Styling, layout, and responsive design.
- **JavaScript** – Application logic and interactive functionality.
- **Chart.js** – Student analytics and data visualisation.
- **Font Awesome** – Icons.

## Data Storage

StudentHub uses the browser's Local Storage to save student records.

This means the application can retain data in the same browser without requiring a separate database or backend server.

## Limitations

StudentHub is currently a frontend-only learning project. It has the following limitations:

1. **No backend server:** The application does not use a server-side application or API.

2. **No online database:** Student records are stored locally in the browser rather than in a central database.

3. **Browser-specific storage:** Records are not automatically synchronised between different browsers or devices.

4. **No user authentication:** The application does not currently provide login accounts, roles, or access control.

5. **No multi-user support:** Multiple users cannot collaborate on a shared student database.

6. **Local data management:** Clearing browser storage or losing the browser's stored data may result in loss of student records. Regular CSV exports are recommended for backup.

7. **CSV import limitations:** Imported files must follow the format and field structure supported by the application.

8. **External dependencies:** Chart.js and Font Awesome rely on external CDN resources and may not load without an internet connection.

## Future Improvements

Possible improvements for future versions include:

- Integration with a backend and online database.
- User authentication and role-based access.
- Cloud-based data storage and synchronisation.
- Improved data backup and recovery.
- More detailed analytics and reporting.
- Stronger server-side validation and security.

## Project Purpose

The main purpose of StudentHub is to demonstrate practical frontend development skills, including DOM manipulation, event handling, form validation, Local Storage, data filtering, sorting, pagination, CSV handling, and responsive UI design.

## Developer

**Jerin Alias**

Student Management System – StudentHub

Built with HTML, CSS, and JavaScript.