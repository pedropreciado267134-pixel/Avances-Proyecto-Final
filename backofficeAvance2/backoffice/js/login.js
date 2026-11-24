document.getElementById("loginForm").addEventListener("submit", async function (event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const message = document.getElementById("formMessage");
  message.textContent = "";
  button.disabled = true;

  try {
    const data = await PortfolioAPI.login({
      email: form.elements.email.value.trim(),
      password: form.elements.password.value
    });

    if (!data || !data.token) {
      throw new Error("La respuesta de inicio de sesión no incluyó un token.");
    }

    localStorage.setItem(PortfolioAPI.TOKEN_KEY, data.token);
    if (data.user) {
      localStorage.setItem(PortfolioAPI.USER_KEY, JSON.stringify(data.user));
    } else {
      localStorage.removeItem(PortfolioAPI.USER_KEY);
    }
    window.location.href = "home.html";
  } catch (error) {
    message.textContent = error.message || "No fue posible iniciar sesión.";
    message.classList.add("is-error");
  } finally {
    button.disabled = false;
  }
});
