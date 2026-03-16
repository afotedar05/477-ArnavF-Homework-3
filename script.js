document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "Fields cannot be empty.";
    return;
  }

  if (!email.includes("@")) {
    message.textContent = "Email must contain @.";
    return;
  }

  if (password.length < 8) {
    message.textContent = "Password must be at least 8 characters long.";
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    message.textContent = data.message;
  } catch (error) {
    message.textContent = "Server error.";
  }
});