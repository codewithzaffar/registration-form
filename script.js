const form = document.getElementById("regForm");
const password = document.getElementById("password");
const strengthBar = document.getElementById("strength");

password.addEventListener("input", () => {
    let val = password.value;
    let strength = 0;

    if (val.length >= 8) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[!@#$%^&*]/.test(val)) strength++;

    strengthBar.style.width = (strength * 33) + "%";
    strengthBar.style.background =
        strength === 1 ? "red" :
        strength === 2 ? "orange" : "green";
});

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let valid = true;

    function setError(id, msg) {
        document.getElementById(id).innerText = msg;
        valid = false;
    }

    function clearErrors() {
        document.querySelectorAll(".error").forEach(el => el.innerText = "");
        document.querySelectorAll("input").forEach(el => el.classList.remove("error-border"));
    }

    clearErrors();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = password.value;
    let confirm = document.getElementById("confirmPassword").value;
    let phone = document.getElementById("phone").value.trim();
    let gender = document.querySelector('input[name="gender"]:checked');
    let terms = document.getElementById("terms").checked;

    if (!name) { setError("nameError", "Name required"); name.classList?.add }
    if (!/^\S+@\S+\.\S+$/.test(email)) setError("emailError", "Invalid email");

    if (!/^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(pass))
        setError("passError", "Weak password");

    if (pass !== confirm) setError("confirmError", "Passwords do not match");

    if (!/^[0-9]{10}$/.test(phone)) setError("phoneError", "Enter 10 digit phone");

    if (!gender) setError("genderError", "Select gender");

    if (!terms) setError("termsError", "Accept terms");

    if (valid) {
        alert("Registration Successful 🎉");
        form.reset();
        strengthBar.style.width = "0%";
    }
});
