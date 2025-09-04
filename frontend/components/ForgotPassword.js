export class ForgotPassword {
  constructor(anchorEl, action) {
    this.anchorEl = anchorEl;
    this.action = action;
    this.anchorEl.addEventListener("click", (e) => {
      e.preventDefault();
      this.action();
    });
  }
}
