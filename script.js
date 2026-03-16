document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "Fields cannot be empty.";
    return;
  }

  if (password.length < 8) {
    message.textContent = "Password must be at least 8 characters long.";
    return;
  }

  message.innerHTML = "Welcome " + email;
});