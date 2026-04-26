"use strict";
let student1 = {
    name: "Alice",
    age: 19,
    email: "alice@example.com",
    subjects: ["Math", "Science", "English"],
};
// Part-2
let student2 = {
    name: "Bob",
    age: 17,
    email: "bob@example.com",
    subjects: ["History", "Geography"],
};
let student3 = {
    name: "Charlie",
    age: 20,
    email: "charlie@example.com",
    subjects: ["Physics", "Chemistry", "Math"],
};
let students = [student1, student2, student3];
console.log(students);
// Part-3
function filterByAge(students) {
    return students.filter((student) => student.age > 18);
}
let olderStudents = filterByAge(students);
console.log(olderStudents);
// Part-4
function countSubjects(student1) {
    return student1.subjects.length;
}
let subjectCount = countSubjects(student1);
console.log(`Number of subjects: ${subjectCount}`);
