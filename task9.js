//// TASK 9: USER LOGIN VALIDATION//
console.log("\n---  User Login Validation ---");

function validateLogin(username, password, email) {
  if (username.includes(" ")) {
    return "Validation Failed: Username should not contain spaces.";
  }
  if (password.length < 8) {
    return "Validation Failed: Password must be minimum 8 characters.";
  }
  if (!email.includes("@")) {
    return "Validation Failed: Email must contain '@'.";
  }
  return "Validation Success: All parameters valid.";
}

console.log(validateLogin("user name", "12345678", "test@hi.com"));
console.log(validateLogin("username", "securePass123", "test@hi.com"));




