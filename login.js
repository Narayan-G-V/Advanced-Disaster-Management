function showFeedback(text, type) {
  const msgEl = document.getElementById("msg");
  if (!msgEl) return;
  msgEl.innerText = text;
  msgEl.className = "msg-feedback " + (type === "success" ? "msg-success" : type === "error" ? "msg-error" : "msg-info");
}

function registerUser() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    showFeedback("⚠️ Username and password cannot be empty.", "error");
    return;
  }

  localStorage.setItem("sc_user", user);
  localStorage.setItem("sc_pass", pass);

  showFeedback("✔️ Registration successful! Logging you in...", "success");
  setTimeout(() => {
    loginUser();
  }, 1000);
}

function loginUser() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  const storedUser = localStorage.getItem("sc_user");
  const storedPass = localStorage.getItem("sc_pass");

  // Fallback for easy demoing (admin/admin)
  if (user === "admin" && pass === "admin") {
    localStorage.setItem("sc_user", "admin");
    localStorage.setItem("sc_pass", "admin");
    localStorage.setItem("sc_loggedIn", "true");
    showFeedback("✔️ Login successful! Welcome back.", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
    return;
  }

  if (storedUser && user === storedUser && pass === storedPass) {
    localStorage.setItem("sc_loggedIn", "true");
    showFeedback("✔️ Access granted! Loading safety dashboard...", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  } else {
    showFeedback("❌ Login failed. Incorrect username or password.", "error");
  }
}

// Biometric simulation logic
let isScanning = false;
function simulateBiometric() {
  if (isScanning) return;
  isScanning = true;

  const bioBox = document.getElementById("biometricBox");
  bioBox.classList.add("scanning");
  showFeedback("⏳ STARTING BIOMETRIC SCAN... PLACE FINGERPRINT ON THE SCANNER", "info");

  setTimeout(() => {
    showFeedback("📡 SCANNING... CHECKING FINGERPRINT MATCH", "info");
  }, 600);

  setTimeout(() => {
    // If no user is registered, register a default admin for a fluid experience
    let storedUser = localStorage.getItem("sc_user");
    if (!storedUser) {
      localStorage.setItem("sc_user", "admin");
      localStorage.setItem("sc_pass", "admin");
    }

    localStorage.setItem("sc_loggedIn", "true");
    bioBox.classList.remove("scanning");
    showFeedback("✔️ SCAN COMPLETE! BIOMETRICS MATCHED. LOGGING IN...", "success");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  }, 1800);
}

// Keypress triggers for easy logins
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    const user = document.getElementById("username").value.trim();
    if (user !== "") {
      loginUser();
    }
  }
});
