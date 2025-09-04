export class RememberMe {
  constructor(checkboxEl, storageKey = "savedEmail") {
    this.checkboxEl = checkboxEl;
    this.storageKey = storageKey;
  }
  hydrate(inputEl) {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      inputEl.value = saved;
      this.checkboxEl.checked = true;
    }
  }
  persist(inputEl) {
    if (this.checkboxEl.checked)
      localStorage.setItem(this.storageKey, inputEl.value);
    else localStorage.removeItem(this.storageKey);
  }
}
