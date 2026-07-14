function calculate() {
    let name = document.getElementById("name").value;
    let attendance = parseFloat(document.getElementById("attendance").value);
    let midterm = parseFloat(document.getElementById("midterm").value);
    let finalExam = parseFloat(document.getElementById("final").value);
    let assignment = parseFloat(document.getElementById("assignment").value);
    let payment = document.getElementById("payment").value;

    if (payment === "Unpaid") {
        document.getElementById("result").innerHTML =
        "<h2>Results cannot be viewed because tuition is unpaid.</h2>";
        return;
    }

    let total = midterm + finalExam + assignment;
    let grade = "";
    let status = "";
    let scholarship = "";

    if (attendance < 75) {
        status = "Fail";
        grade = "F";
    } else {
        if (total >= 90) grade = "A";
        else if (total >= 80) grade = "B";
        else if (total >= 70) grade = "C";
        else if (total >= 60) grade = "D";
        else grade = "F";

        if (grade === "F")
            status = "Fail";
        else
            status = "Pass";

        if (grade === "A")
            scholarship = "Eligible for Scholarship";
    }

    document.getElementById("result").innerHTML = `
        <h2>Student Result</h2>
        <p>Name: ${name}</p>
        <p>Attendance: ${attendance}%</p>
        <p>Total Score: ${total}</p>
        <p>Grade: ${grade}</p>
        <p>Status: ${status}</p>
        <p>${scholarship}</p>
    `;
}