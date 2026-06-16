// TASK 2: COLLEGE ADMISSION FORM

console.log("\n --- College Admission Form---");

function checkAdmissionEligibility(student){
    const{name,age,percentage}=student;

    //requirements
    if(age >= 18 && percentage >=60){
        return `Admission Status: Congratulations ${name}! You are admitted.`;
    }else{
        return`Admission Status: Sorry ${name},you do not meet the eligibility criteria.`;
    }
}

console.log(checkAdmissionEligibility({name:"Anjali",age:19,percentage:78}));
console.log(checkAdmissionEligibility({name:"Rohit",age:17,percentage:85}));