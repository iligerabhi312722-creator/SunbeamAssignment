const students = [
  { id: 1, name: "Rahul Patil", email: "rahul@gmail.com", course: "MERN Stack", marks: 85, city: "Pune", isActive: true },
  { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Java", marks: 92, city: "Mumbai", isActive: true },
  { id: 3, name: "Amit Deshmukh", email: "amit@gmail.com", course: "Python", marks: 68, city: "Pune", isActive: false },
  { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", course: "MERN Stack", marks: 75, city: "Nashik", isActive: true },
  { id: 5, name: "Rohan Shinde", email: "rohan@gmail.com", course: "Java", marks: 55, city: "Mumbai", isActive: true },
  { id: 6, name: "Neha Pawar", email: "neha@gmail.com", course: "Python", marks: 88, city: "Pune", isActive: true }
];

const studentDetails = students.map(({ name, email, course }) => ({ name, email, course }));
const mernStudents = students.filter(({ course }) => course === "MERN Stack");
const studentsAbove75 = students.filter(({ marks }) => marks > 75);
const studentWithId3 = students.find(({ id }) => id === 3);
const studentsByMarks = [...students].sort((a, b) => b.marks - a.marks);
const uppercaseNames = students.map(({ name }) => name.toUpperCase());

console.log("1. All students");
console.table(students);

console.log("\n2. Names, email addresses and courses");
console.table(studentDetails);

console.log("\n3. MERN Stack students");
console.table(mernStudents);

console.log("\n4. Students with more than 75 marks");
console.table(studentsAbove75);

console.log("\n5. Student with ID 3");
console.table([studentWithId3]);

console.log("\n6. Students sorted by marks in descending order");
console.table(studentsByMarks);

console.log("\n7. Student names in uppercase");
console.table(uppercaseNames);
