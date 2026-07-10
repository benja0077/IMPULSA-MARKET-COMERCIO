let currentUser = JSON.parse(localStorage.getItem("impulsaUser")) || null;
let authMode = "login"; // o "register"

function showAuthPanel() {
  const panel = document.getElementById("userPanel");
  const loginBtn = document.getElementById("loginBtn");
  if (currentUser) {
    panel.classList.remove("hidden");
    document.getElementById("userName").textContent = currentUser.nombre;
    loginBtn.textContent = "Mi cuenta";
  } else {
    panel.classList.add("hidden");
    loginBtn.textContent = "👤 Iniciar sesión";
  }
}

document.getElementById("loginBtn").onclick = () => {
  if (currentUser) {
    if (confirm(`Hola ${currentUser.nombre}, ¿quieres cerrar sesión?`)) {
      currentUser = null;
      localStorage.removeItem("impulsaUser");
      showAuthPanel();
    }
    return;
  }
  authMode = "login";
  updateAuthForm();
  document.getElementById("authModal").classList.add("show");
};

document.getElementById("closeAuth").onclick = () =>
  document.getElementById("authModal").classList.remove("show");

document.getElementById("switchAuth").onclick = (e) => {
  e.preventDefault();
  authMode = authMode === "login" ? "register" : "login";
  updateAuthForm();
};

function updateAuthForm() {
  document.getElementById("authTitle").textContent =
    authMode === "login" ? "Iniciar sesión" : "Crear cuenta";
  document.getElementById("authName").classList.toggle("hidden", authMode === "login");
  document.getElementById("switchText").textContent =
    authMode === "login" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?";
  document.getElementById("switchAuth").textContent =
    authMode === "login" ? "Regístrate" : "Inicia sesión";
}

document.getElementById("authForm").onsubmit = (e) => {
  e.preventDefault();
  const email = document.getElementById("authEmail").value;
  const password = document.getElementById("authPassword").value;
  const name = document.getElementById("authName").value;

  const users = JSON.parse(localStorage.getItem("impulsaUsers")) || [];

  if (authMode === "register") {
    if (users.find(u => u.email === email)) {
      return alert("⚠️ Este correo ya está registrado");
    }
    const newUser = { nombre: name, email, password };
    users.push(newUser);
    localStorage.setItem("impulsaUsers", JSON.stringify(users));
    currentUser = newUser;
    localStorage.setItem("impulsaUser", JSON.stringify(newUser));
    alert("✅ ¡Cuenta creada con éxito!");
  } else {
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return alert("❌ Correo o contraseña incorrectos");
    currentUser = found;
    localStorage.setItem("impulsaUser", JSON.stringify(found));
    alert(`👋 Bienvenido, ${found.nombre}`);
  }

  showAuthPanel();
  document.getElementById("authModal").classList.remove("show");
  document.getElementById("authForm").reset();
};

document.getElementById("logoutBtn").onclick = () => {
  currentUser = null;
  localStorage.removeItem("impulsaUser");
  showAuthPanel();
};

showAuthPanel();
