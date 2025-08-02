document.querySelector(".form-container").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent default form submission

  const form = e.target;
  const inputs = form.querySelectorAll("input[type='text'], input[type='email']");
  const textarea = form.querySelector("#message");
  const checkbox = form.querySelector("#check");
  const successCard = form.querySelector(".success-card");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = true;

  // Reset previous errors
  form.querySelectorAll(".error-message").forEach(p => p.classList.add("hidden"));
  form.querySelectorAll("input, textarea").forEach(el => el.classList.remove("error"));
  form.querySelectorAll(".query-row").forEach(row => row.classList.remove("selected"));
  successCard.classList.add("hidden")

  // Text & Email Inputs
  inputs.forEach(input => {
    const errorMsg = input.nextElementSibling;
    if (input.value.trim() === "") {
      input.classList.add("error");
      errorMsg.classList.remove("hidden");
      isValid = false;
    } else if (input.type === "email" && !emailPattern.test(input.value)) {
      input.classList.add("error");
      errorMsg.textContent = "Please enter a valid email address";
      errorMsg.classList.remove("hidden");
      isValid = false;
    }
  });

  // Textarea
  if (textarea.value.trim() === "") {
    textarea.classList.add("error");
    textarea.nextElementSibling.classList.remove("hidden");
    isValid = false;
  }

  // Radio Query Type
  const selectedQuery = form.querySelector("input[name='query']:checked");
  const queryError = form.querySelector(".query-form-row + .error-message");

  if (!selectedQuery) {
    queryError.classList.remove("hidden");
    isValid = false;
  }

  // Checkbox Consent
  const checkboxError = checkbox.nextElementSibling.nextElementSibling;
  if (!checkbox.checked) {
    checkboxError.classList.remove("hidden");
    isValid = false;
  }

  // ✅ All validations passed
  if (isValid) {
    successCard.classList.remove("hidden");
    form.reset(); // 🔁 Reset all fields

    // Optionally, remove selected background for query type
    form.querySelectorAll(".query-row").forEach(row => row.classList.remove("selected"));

     setTimeout(() => {
    successCard.classList.add("hidden");
  }, 3000); // hide after 3 seconds
  }
});
