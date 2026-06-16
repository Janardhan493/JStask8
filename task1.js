//Task 1: Employee Salary Management//

const employees =[
    {id:1,name:"Rahul",salary:25000},
    {id:2,name:"Melvin",salary:50000},
    {id:3,name:"Jaan",salary:75000},
];


const highEarners= employees.filter(emp => emp.salary>40000);
const firstRichEmp = employees.find(emp=>60000);
const totalExpense = employees.reduce((sum,emp) => sum +  emp.salary,0);

const employeeNames = employees.map(emp=>emp.name);


console.log("High Earners (>40k):",highEarners);
console.log("First Employee (>60k):",firstRichEmp);
console.log("Total Expense :",totalExpense);
console.log("Employee Name Array:",employeeNames);
