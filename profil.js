// ==========================
// PROFILE FORM LOGIC
// ==========================

const form = document.querySelector(".profile-form");
const editBtn = document.querySelector(".profile-card .view-btn");

const inputs = document.querySelectorAll(".profile-form input");
const select = document.querySelector(".profile-form select");

// Disable form initially (view mode)
function setReadOnly(state) {
    inputs.forEach(input => input.disabled = state);
    select.disabled = state;
}

// Start in view mode
let isEditing = false;
setReadOnly(true);

// ==========================
// EDIT PROFILE BUTTON
// ==========================
editBtn.addEventListener("click", () => {
    isEditing = !isEditing;

    if (isEditing) {
        setReadOnly(false);
        editBtn.innerHTML = `<i class="fa-solid fa-eye"></i> View Mode`;
        editBtn.style.background = "#dcedc8";
        editBtn.style.color = "#2e7d32";
    } else {
        setReadOnly(true);
        editBtn.innerHTML = `<i class="fa-solid fa-pen"></i> Edit Profile`;
        editBtn.style.background = "";
        editBtn.style.color = "";
    }
});

// ==========================
// VALIDATION FUNCTION
// ==========================
function showMessage(msg, color = "red") {
    let existing = document.querySelector(".form-message");
    if (existing) existing.remove();

    const div = document.createElement("div");
    div.className = "form-message";
    div.textContent = msg;
    div.style.color = color;
    div.style.marginTop = "10px";
    div.style.fontWeight = "500";

    form.appendChild(div);

    setTimeout(() => div.remove(), 3000);
}

// ==========================
// FORM SUBMIT
// ==========================
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();
    const location = inputs[3].value.trim();

    // Empty check
    if (!name || !email || !phone || !location) {
        showMessage("❌ All fields are required!");
        return;
    }

    // Name validation (only alphabets + spaces)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        showMessage("❌ Name should contain only alphabets");
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage("❌ Invalid email format");
        return;
    }

    // Phone validation (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        showMessage("❌ Phone number must be 10 digits");
        return;
    }

    // Success
    showMessage("✅ Profile updated successfully!", "green");

    // Lock form again after save
    setReadOnly(true);
    isEditing = false;

    editBtn.innerHTML = `<i class="fa-solid fa-pen"></i> Edit Profile`;
});