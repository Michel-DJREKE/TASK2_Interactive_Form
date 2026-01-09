const form = document.getElementById("signupForm");
const successMessage = document.getElementById("successMessage");

const inputs = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    password: document.getElementById("password")
};

function showError(input, message) {
    input.nextElementSibling.textContent = message;
}

function clearError(input) {
    input.nextElementSibling.textContent = "";
}

function isEmailValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


inputs.name.addEventListener("blur", () =>
    inputs.name.value.trim()
        ? clearError(inputs.name)
        : showError(inputs.name, "Nom requis")
);

inputs.email.addEventListener("blur", () =>
    isEmailValid(inputs.email.value)
        ? clearError(inputs.email)
        : showError(inputs.email, "Email invalide")
);

inputs.phone.addEventListener("blur", () =>
    inputs.phone.value.length >= 8
        ? clearError(inputs.phone)
        : showError(inputs.phone, "Numéro invalide")
);

inputs.password.addEventListener("blur", () =>
    inputs.password.value.length >= 9
        ? clearError(inputs.password)
        : showError(inputs.password, "Minimum 9 caractères")
);


form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    if (!inputs.name.value.trim()) valid = false;
    if (!isEmailValid(inputs.email.value)) valid = false;
    if (inputs.phone.value.length < 8) valid = false;
    if (inputs.password.value.length < 9) valid = false;

    if (valid) {
        successMessage.style.display = "block";
        form.reset();
    }
});
git add .