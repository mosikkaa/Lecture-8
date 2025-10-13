const form = document.getElementById('signup');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');

const validationFullName = /^[A-Za-z ]{6,}$/;
const validationEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validationPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

const validName = function validateFullname(){
    if (!validationFullName.test(fullname.value.trim())) {
        nameError.textContent = "Full name must be at least 6 letters.";
        nameError.style.display = "block";
        return false;
    } else {
        nameError.style.display = "none";
        return true;
    }
}

const validEmail = function validateEmail(){
    if (!validationEmail.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address.";
        emailError.style.display = "block";
        return false;
    } else {
        emailError.style.display = "none";
        return true;
    }
}

const validPass = function validatePassword(){
    if (!validationPassword.test(password.value)) {
        passwordError.textContent = "Password must be minimum eight characters,at least one letter and one number:";
        passwordError.style.display = "block";
        return false;
    } else {
        passwordError.style.display = "none";
        return true;
    }
}

const checkPass = function checkPassword(){
    if (confirmPassword.value !== password.value) {
        confirmError.textContent = "Passwords do not match.";
        confirmError.style.display = "block";
        return false;
    } else {
        confirmError.style.display = "none";
        return true;
    }
}

form.addEventListener('submit', function(event){
    event.preventDefault();

    if(validName() && validEmail() && validPass() && checkPass()){
        form.reset();
        window.location.href = 'index.html';
    }

})
