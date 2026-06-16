// TASK 5: STUDENT RESULT PROCESSING

console.log("\n---  Student Result Processing ---");

const students =[
    {name:"A",mark:95},
    {name:"B",marks:45},
     {name:"C",mark:55},
 {name:"D",marks:25},
    
];

//Requirements

const passedStudents=students.filter(s => s.mark >= 50);
const failedStudents = students.filter(s => s.mark <50);

const gradeList =students.map(s =>{
    let grade ='F';
    if(s.mark >=90)grade ='A+';
    else if(s.mark >= 75)grade ='A';
      else if(s.mark >= 50)grade ='B';
      return {name: s.name,grade};
});


console.log("Passed Students:", passedStudents);
console.log("Failed Students:", failedStudents);
console.log("Generated Grade List:", gradeList);