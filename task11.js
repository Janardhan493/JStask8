// TASK 11: BIRTHDAY DAY FINDER

console.log("\n---  Birthday Day Finder ---");


function extractBirthdetails(dobString) {
  const dob = new Date(dobString);
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return {
    Day: dob.getDate(),
    Month: months[dob.getMonth()],
    Year: dob.getFullYear(),
    WeekdayName: weekdays[dob.getDay()]
  };
}

console.log("DOB Breakdown (2003-08-15):", extractBirthdetails("2003-08-15"));
