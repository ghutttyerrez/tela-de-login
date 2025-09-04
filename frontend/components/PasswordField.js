import { InputField } from "./InputField.js";

export class PasswordField extends InputField {
  constructor(inputEl, errorEl, toggleBtn) {
    super(inputEl, errorEl);
    this.toggleBtn = toggleBtn;
    this.toggleBtn.addEventListener("click", () => this.toggleVisibility());
  }

  toggleVisibility() {
    this.inputEl.type = this.inputEl.type === "password" ? "text" : "password";
  }
}
