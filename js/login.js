// Esperar a que cargue el contenido del DOM
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const errorMessage = document.getElementById("errorMessage");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Intentar iniciar sesión con Firebase
    firebase.auth().signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        // Inicio de sesión exitoso
        console.log("Login exitoso");
        window.location.href = "main.html"; // redirige al portal principal
      })
      .catch((error) => {
        console.error("Error de login:", error.message);
        errorMessage.textContent = "Invalid username or password.";
      });
  });
});
