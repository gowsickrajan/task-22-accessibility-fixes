const form = document.getElementById("registrationForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const departmentSelect = document.getElementById("department");
const registerNumberInput = document.getElementById("registerNumber");
const feedbackBox = document.getElementById("formFeedback");
const infoButton = document.getElementById("infoBtn");
const helpText = document.getElementById("helpText");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (infoButton && helpText) {
  infoButton.addEventListener("click", () => {
    const willExpand = helpText.hasAttribute("hidden");
    if (willExpand) {
      helpText.removeAttribute("hidden");
    } else {
      helpText.setAttribute("hidden", "");
    }
    infoButton.setAttribute("aria-expanded", String(willExpand));
  });
}

function setFieldError(inputElement, message) {
  const errorElement = document.getElementById(`${inputElement.id}-error`);
  if (!errorElement) {
    return;
  }
  if (message) {
    errorElement.textContent = message;
    errorElement.removeAttribute("hidden");
    inputElement.setAttribute("aria-invalid", "true");
    inputElement.setAttribute("aria-describedby", errorElement.id);
  } else {
    errorElement.textContent = "";
    errorElement.setAttribute("hidden", "");
    inputElement.removeAttribute("aria-invalid");
    inputElement.removeAttribute("aria-describedby");
  }
}

function showFeedback(message, isError) {
  feedbackBox.textContent = message;
  feedbackBox.setAttribute("role", isError ? "alert" : "status");
  feedbackBox.setAttribute("aria-live", isError ? "assertive" : "polite");
  feedbackBox.removeAttribute("hidden");
  feedbackBox.className = isError
    ? "feedback feedback--error"
    : "feedback feedback--success";
}

for (const field of [fullNameInput, emailInput, departmentSelect, registerNumberInput]) {
  if (!field) {
    continue;
  }
  field.addEventListener("input", () => {
    setFieldError(field, "");
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const department = departmentSelect.value.trim();
    const registerNumber = registerNumberInput.value.trim();

    const fieldErrors = [];

    if (!fullName) {
      setFieldError(fullNameInput, "Enter your full name.");
      fieldErrors.push(fullNameInput);
    } else {
      setFieldError(fullNameInput, "");
    }

    if (!email) {
      setFieldError(emailInput, "Enter your student email address (e.g., name@college.edu).");
      fieldErrors.push(emailInput);
    } else if (!EMAIL_PATTERN.test(email)) {
      setFieldError(emailInput, "Enter a valid email address (for example, name@college.edu).");
      fieldErrors.push(emailInput);
    } else {
      setFieldError(emailInput, "");
    }

    if (!department) {
      setFieldError(departmentSelect, "Select your department.");
      fieldErrors.push(departmentSelect);
    } else {
      setFieldError(departmentSelect, "");
    }

    if (!registerNumber) {
      setFieldError(registerNumberInput, "Enter your register number (e.g., CS202601).");
      fieldErrors.push(registerNumberInput);
    } else {
      setFieldError(registerNumberInput, "");
    }

    if (fieldErrors.length > 0) {
      showFeedback(
        `Please fix ${fieldErrors.length} highlighted field${fieldErrors.length > 1 ? "s" : ""} below.`,
        true
      );
      fieldErrors[0].focus();
      return;
    }

    showFeedback(
      `Registration submitted for ${fullName} (${registerNumber}, ${department}).`,
      false
    );
    form.reset();
    for (const field of [fullNameInput, emailInput, departmentSelect, registerNumberInput]) {
      setFieldError(field, "");
    }
  });
}
