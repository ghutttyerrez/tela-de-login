export class Form {
  constructor({
    formEl,
    emailField,
    passwordField,
    errorBanner,
    rememberMe,
    api,
    validation,
  }) {
    this.formEl = formEl;
    this.emailField = emailField;
    this.passwordField = passwordField;
    this.errorBanner = errorBanner;
    this.rememberMe = rememberMe;
    this.api = api;
    this.validation = validation;
  }
  init() {
    this.emailField.onChange(() => {
      if (!this.validation.validateEmail(this.emailField.getValue()))
        this.emailField.setError("Email inválido.");
      else this.emailField.clearError();
    });
    this.passwordField.onChange(() => {
      if (!this.validation.validatePassword(this.passwordField.getValue()))
        this.passwordField.setError("Senha inválida.");
      else this.passwordField.clearError();
    });
    this.formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = this.emailField.getValue();
      const password = this.passwordField.getValue();
      if (!this.validation.validateEmail(email))
        return this.errorBanner.show("Email inválido.");
      if (!this.validation.validatePassword(password))
        return this.errorBanner.show("Senha inválida.");
      this.errorBanner.hide();
      this.rememberMe.persist(this.emailField.inputEl);

      try {
        const result = await this.api.login(email, password);

        if (result.success) {
          this.errorBanner.hide();
          console.log("Login realizado com sucesso:", result);
          // Aqui você pode redirecionar para dashboard ou mostrar modal de sucesso
          alert("Login realizado com sucesso!");
        } else {
          this.errorBanner.show(result.message || "Erro no login");
        }
      } catch (error) {
        console.error("Erro no login:", error);
        this.errorBanner.show("Erro de conexão com o servidor");
      }
    });
  }
}
