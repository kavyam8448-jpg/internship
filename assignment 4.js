// Student Manager using Arrays and Objects

// Array to store student objects
let students = [
  { name: "Rahul", marks: [80, 75, 90] },
  { name: "Anita", marks: [85, 70, 78] },
  { name: "Kiran", marks: [60, 65, 70] }
];

// Function to calculate average marks
function calculateAverage(marks) {
  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }

  return total / marks.length;
}

// Display student details with average
students.forEach(function(student) {
  let avg = calculateAverage(student.marks);
  console.log("Student Name: " + student.name);
  console.log("Marks: " + student.marks.join(", "));
  console.log("Average Marks: " + avg.toFixed(2));
  console.log("-------------------------");
});