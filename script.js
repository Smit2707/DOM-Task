const studentList = document.getElementById("studentList");

const sortName = document.getElementById("sortName");
const sortAge = document.getElementById("sortAge");
const sortMarks = document.getElementById("sortMarks");

const students = [
    {
        name: "Rahul",
        age: 22,
        marks: 85
    },
    {
        name: "Amit",
        age: 20,
        marks: 92
    },
    {
        name: "Sneha",
        age: 21,
        marks: 78
    },
    {
        name: "Priya",
        age: 19,
        marks: 95
    }
];

renderStudents(students);

sortName.addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.name.localeCompare(b.name);

    });

    renderStudents(students);

});


sortAge.addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.age - b.age;

    });

    renderStudents(students);

});


sortMarks.addEventListener("click", function () {

    students.sort(function (a, b) {

        return b.marks - a.marks;

    });

    renderStudents(students);

});


function renderStudents(studentArray) {

    studentList.innerHTML = "";

    studentArray.forEach(function (student) {

        const card = document.createElement("div");

        card.className = "border p-4 rounded";

        card.innerHTML = `
            <h2 class="font-bold text-xl">
                ${student.name}
            </h2>

            <p>
                Age: ${student.age}
            </p>

            <p>
                Marks: ${student.marks}
            </p>
        `;

        studentList.appendChild(card);

    });

}