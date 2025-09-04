import { InputField } from "./components/InputField.js";
import { PasswordField } from "./components/PasswordField.js";
import { ErrorBanner } from "./components/ErrorBanner.js";
import { RememberMe } from "./components/RememberMe.js";
import { ForgotPassword } from "./components/ForgotPassword.js";
import { Form } from "./components/Form.js";
import { validateEmail, validatePassword } from "./modules/validation.js";
import { showError, hideError } from "./modules/ui.js";
import { login } from "./modules/api.js";

document.addEventListener("DOMContentLoaded", () => {
  const emailField = new InputField(
    document.getElementById("email"),
    document.getElementById("emailError")
  );
  const passwordField = new PasswordField(
    document.getElementById("password"),
    document.getElementById("passwordError"),
    document.getElementById("togglePassword")
  );
  const errorBanner = new ErrorBanner(document.getElementById("error-message"));
  const rememberMe = new RememberMe(document.getElementById("rememberMe"));
  rememberMe.hydrate(document.getElementById("email"));
  const forgotPassword = new ForgotPassword(
    document.querySelector(".forgot-password"),
    () => {
      window.location.href = "/recuperar-senha.html";
    }
  );
  const form = new Form({
    formEl: document.getElementById("loginForm"),
    emailField,
    passwordField,
    errorBanner,
    rememberMe,
    api: { login },
    validation: { validateEmail, validatePassword },
  });
  form.init();
});
