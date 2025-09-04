export class InputField {
  constructor(inputEl, errorEl) {
    this.inputEl = inputEl;
    this.errorEl = errorEl;
  }
  getValue() {
    return this.inputEl.value;
  }
  setValue(value) {
    this.inputEl.value = value;
  }
  setError(message) {
    if (this.errorEl) {
      this.errorEl.textContent = message;
      this.errorEl.style.display = "block";
    }
  }
  clearError() {
    if (this.errorEl) {
      this.errorEl.textContent = "";
      this.errorEl.style.display = "none";
    }
  }
  onChange(handler) {
    this.inputEl.addEventListener("input", handler);
  }
}
