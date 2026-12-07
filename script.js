// // Student Result Management System

const STORAGE_KEY = "studentResults";

// DOM Elements
const form = document.getElementById("resultForm");
const nameInput = document.getElementById("studentName");
const idInput = document.getElementById("studentId");
const englishInput = document.getElementById("english");
const mathInput = document.getElementById("math");
const computerInput = document.getElementById("computer");

const message = document.getElementById("message");
const summary = document.getElementById("summary");
const resultTable = document.getElementById("resultTable");

const searchInput = document.getElementById("searchInput");
const gradeFilter = document.getElementById("gradeFilter");

// Load data from LocalStorage
let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Calculate Grade
function calculateGrade(average) {
    if (average >= 80) return "A+";
    else if (average >= 70) return "A";
    else if (average >= 60) return "A-";
    else if (average >= 50) return "B";
    else if (average >= 40) return "C";
    else return "F";
}

// Save data
function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Display message
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

// Add Student
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const id = idInput.value.trim();

    const english = Number(englishInput.value);
    const math = Number(mathInput.value);
    const computer = Number(computerInput.value);

    // Validate inputs
    if (
        name === "" ||
        id === "" ||
        englishInput.value === "" ||
        mathInput.value === "" ||
        computerInput.value === ""
    ) {
        showMessage("Please fill in all fields!", "red");
        return;
    }

    if (
        english < 0 || english > 100 ||
        math < 0 || math > 100 ||
        computer < 0 || computer > 100
    ) {
        showMessage("Marks must be between 0 and 100!", "red");
        return;
    }

    // Check duplicate ID
    const duplicate = students.some(student => student.id === id);

    if (duplicate) {
        showMessage("Student ID already exists!", "red");
        return;
    }

    // Calculate results
    const total = english + math + computer;
    const average = total / 3;
    const grade = calculateGrade(average);

    // Create student object
    const student = {
        name,
        id,
        english,
        math,
        computer,
        total,
        average,
        grade
    };

    students.push(student);

    saveData();
    displayStudents();

    form.reset();
    showMessage("Student added successfully!", "green");
});

// Display Students
function displayStudents() {

    resultTable.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedGrade = gradeFilter.value;

    const filteredStudents = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.id.toLowerCase().includes(searchText);

        const matchesGrade =
            selectedGrade === "All" ||
            student.grade === selectedGrade;

        return matchesSearch && matchesGrade;
    });

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.total}</td>
            <td>${student.average.toFixed(2)}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent('${student.id}')">
                    Delete
                </button>
            </td>
        `;

        resultTable.appendChild(row);
    });

    // Calculate Class Average
    let classAverage = 0;

    if (students.length > 0) {
        const totalAverage = students.reduce(
            (sum, student) => sum + student.average, 0
        );

        classAverage = totalAverage / students.length;
    }

    summary.textContent =
        "Total Students: " + students.length +
        " | Class Average: " + classAverage.toFixed(2);
}

// Search Students
searchInput.addEventListener("input", displayStudents);

// Filter by Grade
gradeFilter.addEventListener("change", displayStudents);

// Delete Student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(student => student.id !== id);

        saveData();
        displayStudents();
        showMessage("Student deleted successfully!","green");
    }
}
// Initial Display
displayStudents();
