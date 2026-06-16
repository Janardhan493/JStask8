//// TASK 13: HOSPITAL PATIENT MANAGEMENT

console.log("\n---  Hospital Patient Management ---");
const patients = [
  { id: 101, name: "Amit", condition: "Stable" },
  { id: 102, name: "Suresh", condition: "Critical" },
  { id: 103, name: "Priya", condition: "Critical" },
  { id: 104, name: "Neha", condition: "Stable" }
];

// Requirements:
const criticalPatients = patients.filter(p => p.condition === "Critical");
const patient102 = patients.find(p => p.id === 102);
const totalPatients = patients.length;

console.log("Critical Patients:", criticalPatients);
console.log("Patient found by ID 102:", patient102);
console.log("Count Total Patients:", totalPatients);