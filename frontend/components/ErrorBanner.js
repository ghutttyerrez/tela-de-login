export class ErrorBanner {
  constructor(errorEl) {
    this.errorEl = errorEl;
  }

  show(msg) {
    this.errorEl.textContent = msg;
    this.errorEl.style.display = "block";
  }

  hide() {
    this.errorEl.textContent = "";
    this.errorEl.style.display = "none";
  }
}
