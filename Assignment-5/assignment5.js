const students = [
  { id: 1, name: "Rahul Patil", email: "rahul@gmail.com", course: "MERN Stack", marks: 85, city: "Pune", isActive: true },
  { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Java", marks: 92, city: "Mumbai", isActive: true },
  { id: 3, name: "Amit Deshmukh", email: "amit@gmail.com", course: "Python", marks: 68, city: "Pune", isActive: false },
  { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", course: "MERN Stack", marks: 75, city: "Nashik", isActive: true },
  { id: 5, name: "Rohan Shinde", email: "rohan@gmail.com", course: "Java", marks: 55, city: "Mumbai", isActive: true },
  { id: 6, name: "Neha Pawar", email: "neha@gmail.com", course: "Python", marks: 88, city: "Pune", isActive: true }
];

// 1. Display all student records
console.log("\n1. All students");
console.table(students);

// 2. Display only name, email and course
const studentDetails = students.map((student) => ({
  name: student.name,
  email: student.email,
  course: student.course
}));
console.log("\n2. Name, email and course");
console.table(studentDetails);

// 3. Display MERN Stack students
const mernStudents = students.filter((student) => student.course === "MERN Stack");
console.log("\n3. MERN Stack students");
console.table(mernStudents);

// 4. Display students with more than 75 marks
const above75 = students.filter((student) => student.marks > 75);
console.log("\n4. Students with more than 75 marks");
console.table(above75);

// 5. Find the student with ID 3
const studentId3 = students.find((student) => student.id === 3);
console.log("\n5. Student with ID 3");
console.log(studentId3);

// 6. Sort by marks from highest to lowest
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log("\n6. Students sorted by marks");
console.table(sortedStudents);

// 7. Display all names in uppercase
const uppercaseNames = students.map((student) => student.name.toUpperCase());
console.log("\n7. Names in uppercase");
console.log(uppercaseNames);
