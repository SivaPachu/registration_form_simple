var nameInput = document.getElementById("name");
var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirmPassword");
var button = document.getElementById("btn");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var confirmPasswordError = document.getElementById("confirmPasswordError");

function checkForm() {
    var validEmail =
        email.value.endsWith("@gmail.com") ||
        email.value.endsWith("@outlook.com") ||
        email.value.endsWith("@yahoo.com");

    var validPassword = password.value.length >= 6;

    var samePassword = password.value === confirmPassword.value;

    // Name validation
    if (nameInput.value.trim() === "") {

        nameError.textContent = "Name is required";
        nameError.classList.remove("hidden");

    }
    else {

        nameError.classList.add("hidden");

    }

    // Email validation
    if (email.value !== "" && !validEmail) {

        emailError.textContent =
            "Please enter a valid Gmail, Outlook, or Yahoo email";

        emailError.classList.remove("hidden");

    }
    else {

        emailError.classList.add("hidden");

    }

    // Password validation

    if (password.value !== "" && !validPassword) {

        passwordError.textContent =
            "Password must contain at least 6 characters";

        passwordError.classList.remove("hidden");

    }
    else {

        passwordError.classList.add("hidden");

    }

    // Confirm password validation
    if (confirmPassword.value !== "" && !samePassword) {

        confirmPasswordError.textContent =
            "Passwords do not match";

        confirmPasswordError.classList.remove("hidden");

    }
    else {

        confirmPasswordError.classList.add("hidden");

    }

    // Enable / Disable Reset button
    if (
        nameInput.value.trim() !== "" &&
        email.value.trim() !== "" &&
        password.value !== "" &&
        confirmPassword.value !== "" &&
        validEmail &&
        validPassword &&
        samePassword
    ) {
        button.disabled = false;
    }
    else {
        button.disabled = true;
    }
}

nameInput.addEventListener("input", checkForm);
email.addEventListener("input", checkForm);
password.addEventListener("input", checkForm);
confirmPassword.addEventListener("input", checkForm);

button.addEventListener("click", function () {
    alert("Your Response is saved! Thanks for filling up!");
});
