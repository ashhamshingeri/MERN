// Part-1
type Student = {
  name: string;
  age: number;
  email: string;
  subjects: string[];
};

let student1: Student = {
  name: "Alice",
  age: 19,
  email: "alice@example.com",
  subjects: ["Math", "Science", "English"],
};

// Part-2
let student2: Student = {
  name: "Bob",
  age: 17,
  email: "bob@example.com",
  subjects: ["History", "Geography"],
};

let student3: Student = {
  name: "Charlie",
  age: 20,
  email: "charlie@example.com",
  subjects: ["Physics", "Chemistry", "Math"],
};

let students: Student[] = [student1, student2, student3];

console.log(students);

// Part-3
function filterByAge(students: Student[]): Student[] {
  return students.filter((student) => student.age > 18);
}

let olderStudents = filterByAge(students);
console.log(olderStudents);

// Part-4
function countSubjects(student1: Student): number {
  return student1.subjects.length;
}

let subjectCount = countSubjects(student1);
console.log(`Number of subjects: ${subjectCount}`);
