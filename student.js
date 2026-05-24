// Global array to store student objects
var students = [];

// Load data from localStorage if it exists (Bonus Feature)
if (localStorage.getItem("studentData") !== null) {
    students = JSON.parse(localStorage.getItem("studentData"));
}

// Get HTML elements
var studentForm = document.getElementById("student-form");
var nameInput = document.getElementById("student-name");
var gradeInput = document.getElementById("student-grade");
var studentList = document.getElementById("student-list");
var averageGradeDisplay = document.getElementById("average-grade");

// Function to calculate the average using a basic for-loop
function calculateAverage() {
    if (students.length === 0) {
        return 0;
    }
    
    var total = 0;
    for (var i = 0; i < students.length; i++) {
        total = total + students[i].grade;
    }
    
    return total / students.length;
}

// Function to show the students in the HTML table
function renderTable() {
    // Clear out the table rows first
    studentList.innerHTML = "";
    
    // Get current average for the bonus highlighting feature
    var currentAverage = calculateAverage();
    averageGradeDisplay.textContent = currentAverage.toFixed(2);
    
    // Loop through the array and build table rows manually
    for (var i = 0; i < students.length; i++) {
        var currentStudent = students[i];
        
        // Create table row element
        var row = document.createElement("tr");
        
        // Bonus: check if student is above class average
        if (currentStudent.grade > currentAverage && students.length > 1) {
            row.className = "above-average";
        }
        
        // Create Table Data columns
        var nameCell = document.createElement("td");
        nameCell.textContent = currentStudent.name;
        
        var gradeCell = document.createElement("td");
        gradeCell.textContent = currentStudent.grade;
        
        var actionCell = document.createElement("td");
        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        
        // Set up what happens when clicking delete button
        deleteButton.setAttribute("onclick", "removeStudent(" + currentStudent.id + ")");
        
        actionCell.appendChild(deleteButton);
        
        // Add cells to row
        row.appendChild(nameCell);
        row.appendChild(gradeCell);
        row.appendChild(actionCell);
        
        // Add row to table body
        studentList.appendChild(row);
    }
    
    // Save to localStorage (Bonus Feature)
    localStorage.setItem("studentData", JSON.stringify(students));
}

// Event listener for the form submission
studentForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop page from reloading
    
    var inputtedName = nameInput.value.trim();
    var inputtedGrade = parseFloat(gradeInput.value);
    
    // Input Validation
    if (inputtedName === "") {
        alert("Please enter a student name!");
        return;
    }
    
    if (isNaN(inputtedGrade) || inputtedGrade < 0 || inputtedGrade > 100) {
        alert("Please enter a valid grade between 0 and 100!");
        return;
    }
    
    // Create student object
    var studentObject = {
        id: Date.now(), // Unique number identifier
        name: inputtedName,
        grade: inputtedGrade
    };
    
    // Add object to global array
    students.push(studentObject);
    
    // Refresh table layout and save
    renderTable();
    
    // Clear inputs for next entry
    nameInput.value = "";
    gradeInput.value = "";
});

// Function to delete a student by their ID
function removeStudent(studentId) {
    var newStudentArray = [];
    
    // Filter array manually using a loop to find the ID match
    for (var i = 0; i < students.length; i++) {
        if (students[i].id !== studentId) {
            newStudentArray.push(students[i]);
        }
    }
    
    // Update main array and refresh view
    students = newStudentArray;
    renderTable();
}

// Run this on initial page load to show any saved data
renderTable();