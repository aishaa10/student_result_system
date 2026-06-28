let students = [
    {
        regNumber: "CSC001",
        name: "Aisha Tijani",
        reaction: 80,
        memory: 92,
        verbal: 61,
        visual: 72
    },
    {
        regNumber: "CSC002",
        name: "John Doe",
        reaction: 95,
        memory: 87,
        verbal: 90,
        visual: 93
    },
    {
        regNumber: "CSC003",
        name: "Mary James",
        reaction: 65,
        memory: 70,
        verbal: 75,
        visual: 68
    },
    {
        regNumber: "CSC004",
        name: "David Peter",
        reaction: 88,
        memory: 82,
        verbal: 79,
        visual: 85
    },
    {
        regNumber: "CSC005",
        name: "Grace Musa",
        reaction: 55,
        memory: 60,
        verbal: 58,
        visual: 62
    }
];
function checkRegNumber() {
    let regNumber = document.getElementById("regNumber").value;
    regNumber = regNumber.trim().toUpperCase();
    if (regNumber == "") {
        alert("Please enter your registration number.");
        return;
    }
    let found = false;
    for (let i = 0; i < students.length; i++) {
        if (regNumber == students[i].regNumber) {
             alert("Registration number accepted!");
            window.location = "results.html";
            return;
        }
    }

    if (found == false) {
        alert("Registration number not found.");
    }
}


function loadResult() {
    let index = localStorage.getItem("studentIndex");
    if (index == null) {
        return;
    }

    let student = students[index];
    
    let average =
    (student.reaction +
    student.memory +
    student.verbal +
    student.visual) / 4;
    average = Math.round(average);

    let grade;
    if (average >= 80) {
        grade = "Excellent";
    }

    else if (average >= 70) {
        grade = "Great";
    }

    else if (average >= 60) {
        grade = "Good";
    }

    else {
        grade = "Needs Improvement";
    }

let position = 1;
for (let i = 0; i < students.length; i++) {
    let otherAverage =
    (students[i].reaction +
    students[i].memory +
    students[i].verbal +
    students[i].visual) / 4;

    if (otherAverage > (
        student.reaction +
        student.memory +
        student.verbal +
        student.visual
    ) / 4) {
        position++;
    }
}

    let studentsBehind = students.length - position;
    average = Math.round(average);
    console.log("Average:", average);
console.log("Position:", position);

    let percentile =
    (studentsBehind / students.length) * 100;
    percentile = Math.round(percentile);

    document.getElementById("studentName").innerHTML =
    student.name;

    document.getElementById("studentReg").innerHTML =
    student.regNumber;

    document.getElementById("overallScore").innerHTML =
    average;

    document.getElementById("grade").innerHTML =
    grade;

    document.getElementById("reaction").innerHTML =
    student.reaction;

    document.getElementById("memory").innerHTML =
    student.memory;

    document.getElementById("verbal").innerHTML =
    student.verbal;

    document.getElementById("visual").innerHTML =
    student.visual;

    document.getElementById("percentile").innerHTML =
    percentile;
}
