let form = document.getElementById("studentForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let isvalid = true;

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let mark1 = document.getElementById("mark1").value;
    let mark2 = document.getElementById("mark2").value;
    let mark3 = document.getElementById("mark3").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let nameError = document.getElementById("nameError");
    let ageError = document.getElementById("ageError");
    let emailError = document.getElementById("emailError");
    let mark1Error = document.getElementById("mark1Error");
    let mark2Error = document.getElementById("mark2Error");
    let mark3Error = document.getElementById("mark3Error");
    let passwordError = document.getElementById("passwordError");
    let confirmError = document.getElementById("confirmError");

    nameError.innerText = "";
    ageError.innerText = "";
    emailError.innerText = "";
    mark1Error.innerText = "";
    mark2Error.innerText = "";
    mark3Error.innerText = "";
    passwordError.innerText = "";
    confirmError.innerText = "";

    if (name === "") {
        nameError.innerText = "Name is required";
        isvalid = false;
    } else if (name.length < 3) {
        nameError.innerText = "Minimum 3 characters required";
        isvalid = false;
    } else if (!/^[a-zA-Z]+$/.test(name)) {
        nameError.innerText = "Only alphabets allowed";
        isvalid = false;
    }

    if (age === "") {
        ageError.innerText = "Age is required";
        isvalid = false;
    } else if (isNaN(age)) {
        ageError.innerText = "Age must be a number";
        isvalid = false;
    } else if (age < 18 || age > 30) {
        ageError.innerText = "Age must be between 18 and 30";
        isvalid = false;
    }

    if (email === "") {
        emailError.innerText = "Email required";
        isvalid = false;
    } else if (!email.includes("@") || !email.includes(".") || email.includes(" ")) {
        emailError.innerText = "Invalid email format";
        isvalid = false;
    }

    if (mark1 === "" || isNaN(mark1) || mark1 < 0 || mark1 > 100) {
        mark1Error.innerText = "marks between 0 and 100";
        isvalid = false;
    }

    if (mark2 === "" || isNaN(mark2) || mark2 < 0 || mark2 > 100) {
        mark2Error.innerText = "marks between 0 and 100";
        isvalid = false;
    }

    if (mark3 === "" || isNaN(mark3) || mark3 < 0 || mark3 > 100) {
        mark3Error.innerText = "Enter marks between 0 and 100";
        isvalid = false;
    }

    if (password === "") {
        passwordError.innerText = "Password is required";
        isvalid = false;
    } else if (password.length < 6) {
        passwordError.innerText = "Minimum 6 characters required";
        isvalid = false;
    }

    if (confirmPassword === "") {
        confirmError.innerText = "Confirm your password";
        isvalid = false;
    } else if (password !== confirmPassword) {
        confirmError.innerText = "Passwords not match";
        isvalid = false;
    }

    if (isvalid) {
        let total = Number(mark1) + Number(mark2) + Number(mark3);
        let percentage = total / 3;

        let result = "Fail";
        if (mark1 >= 40 && mark2 >= 40 && mark3 >= 40) {
            result = "Pass";
        }

        let grade = "Fail";
        if (percentage >= 75) grade = "A";
        else if (percentage >= 60) grade = "B";
        else if (percentage >= 40) grade = "C";

        let eligibility;

        if (age >= 18 && age <= 30) {
            eligibility = "Eligible";
        } else {
            eligibility = "Not Eligible";
        }

        document.getElementById("successMsg").innerText = "Registration Successful";

        document.getElementById("dName").innerText = name;
        document.getElementById("dAge").innerText = age;
        document.getElementById("dEmail").innerText = email;
        document.getElementById("dTotal").innerText = total;
        document.getElementById("dPercentage").innerText = percentage.toFixed(2) + "%";
        document.getElementById("dResult").innerText = result;
        document.getElementById("dGrade").innerText = grade;
        document.getElementById("dEligibility").innerText = eligibility;
    }
});
