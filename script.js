var nameInput = document.getElementById("name");
var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirmPassword");
var button = document.getElementById("btn");


function checkForm() {

    var validEmail =
        email.value.endsWith("@gmail.com") ||
        email.value.endsWith("@outlook.com") ||
        email.value.endsWith("@yahoo.com");

    var validPassword = password.value.length >= 6;

    var samePassword = password.value === confirmPassword.value;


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