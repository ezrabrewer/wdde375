const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const nameField = document.getElementById("contact-name");
    const formStatus = document.getElementById("form-status");

    nameField.addEventListener("input", () => {
        nameField.setCustomValidity("");
        formStatus.textContent = "";
    });

    contactForm.addEventListener("invalid", (event) => {
        if (event.target instanceof HTMLInputElement) {
            formStatus.textContent = event.target.validationMessage;
        }
    }, true);

    contactForm.addEventListener("submit", (event) => {
        if (nameField.value.trim().length === 0) {
            event.preventDefault();
            nameField.setCustomValidity("Enter a name that includes at least one non-space character.");
            nameField.reportValidity();
            nameField.focus();
            formStatus.textContent = "Please enter your name.";
        }
    });
}
