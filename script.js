
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        department: document.getElementById("department").value,
        year: document.getElementById("year").value
    };

    if (!/^[0-9]{10}$/.test(student.mobile)) {
        alert("Enter a valid 10-digit mobile number");
        return;
    }

    if (students.some(s => s.roll === student.roll)) {
        alert("Roll number already registered!");
        return;
    }

    students.push(student);
    displayStudents();
    form.reset();

    alert("Student registered successfully!");
});

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.email,
            student.department,
            student.year
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            students.splice(index, 1);
            displayStudents();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        studentList.appendChild(row);
    });
}
