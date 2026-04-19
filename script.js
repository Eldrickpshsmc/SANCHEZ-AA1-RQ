/*
  Signup Form Validation
  Author: Student
  Purpose: Check all inputs before allowing submission
*/

function validateForm() {

  // CLEAR ALL ERRORS USING CLASS
  let errors = document.getElementsByClassName("error");
  for (let i = 0; i < errors.length; i++) {
    errors[i].innerHTML = "";
  }
  document.getElementById("successMsg").innerHTML = "";

  let isValid = true;

  // ---------------- PERSONAL INFO ----------------

  let name = document.getElementById("name").value.trim();
  if (name.length < 2) {
    document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
    isValid = false;
  }

  let birth = document.getElementById("birth").value;
  if (birth === "") {
    document.getElementById("birthError").innerHTML = "Birthdate is required.";
    isValid = false;
  } else {
    let today = new Date();
    let bday = new Date(birth);
    let age = today.getFullYear() - bday.getFullYear();

    if (today < new Date(today.getFullYear(), bday.getMonth(), bday.getDate())) {
      age--;
    }

    if (age < 13) {
      document.getElementById("birthError").innerHTML = "You must be at least 13 years old.";
      isValid = false;
    }
  }

  let sex = document.getElementsByName("sex");
  let sexChosen = false;
  for (let i = 0; i < sex.length; i++) {
    if (sex[i].checked) {
      sexChosen = true;
    }
  }
  if (!sexChosen) {
    document.getElementById("sexError").innerHTML = "Please select your sex.";
    isValid = false;
  }

  let email = document.getElementById("email").value.trim();
  if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("emailError").innerHTML = "Enter a valid email address.";
    isValid = false;
  }

  // ---------------- ACCOUNT ----------------

  let username = document.getElementById("username").value.trim();
  let validUser = /^[a-zA-Z0-9]+$/;

  if (username.length < 8 || username.length > 20) {
    document.getElementById("userError").innerHTML = "Username must be 8–20 characters.";
    isValid = false;
  }
  if (!validUser.test(username)) {
    document.getElementById("userError").innerHTML = "Only letters and numbers allowed.";
    isValid = false;
  }

  let password = document.getElementById("password").value;

  if (password.length < 10) {
    document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
    isValid = false;
  }
  if (!/[A-Z]/.test(password)) {
    document.getElementById("passError").innerHTML = "Include at least one uppercase letter.";
    isValid = false;
  }
  if (!/[a-z]/.test(password)) {
    document.getElementById("passError").innerHTML = "Include at least one lowercase letter.";
    isValid = false;
  }
  if (!/[0-9]/.test(password)) {
    document.getElementById("passError").innerHTML = "Include at least one number.";
    isValid = false;
  }

  let confirm = document.getElementById("confirm").value;
  if (confirm !== password) {
    document.getElementById("confirmError").innerHTML = "Passwords do not match.";
    isValid = false;
  }

  // ---------------- TOPIC QUESTIONS ----------------

  let issue = document.getElementById("issue").value;
  if (issue === "") {
    document.getElementById("issueError").innerHTML = "Please choose an issue.";
    isValid = false;
  }

  let actions = document.getElementsByName("actions");
  let actionChosen = false;
  for (let i = 0; i < actions.length; i++) {
    if (actions[i].checked) {
      actionChosen = true;
    }
  }
  if (!actionChosen) {
    document.getElementById("actionError").innerHTML = "Select at least one action.";
    isValid = false;
  }

  let part = document.getElementsByName("participation");
  let partChosen = false;
  for (let i = 0; i < part.length; i++) {
    if (part[i].checked) {
      partChosen = true;
    }
  }
  if (!partChosen) {
    document.getElementById("partError").innerHTML = "Select your participation level.";
    isValid = false;
  }

  // ---------------- SUCCESS ----------------

  if (isValid) {
    document.getElementById("successMsg").innerHTML =
      "Successfully signed up! Welcome to the advocacy.";
  }

  return isValid;
}