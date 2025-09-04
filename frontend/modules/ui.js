export function showError(message) {
  const errorElement = document.getElementById("error-message");
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }
}

export function hideError() {
  const errorElement = document.getElementById("error-message");
  if (errorElement) {
    errorElement.textContent = "";
    errorElement.style.display = "none";
  }
}

export function togglePasswordVisibility() {
  const inputPassword = document.getElementById("password");
  if (inputPassword.type === "password") {
    inputPassword.type = "text";
  } else {
    inputPassword.type = "password";
  }
}
