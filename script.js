document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  // Logika Login (Hanya berjalan di index.html)
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const loginMessage = document.getElementById("loginMessage");

      // Kredensial yang Diterima (Simulasi)
      const validUsername = "Sazkia";
      const validPassword = "kia123";

      if (username === validUsername && password === validPassword) {
        loginMessage.textContent =
          "Login Berhasil! Mengarahkan ke Dashboard...";
        loginMessage.className = "message success";

        // SIMPAN USERNAME ke Local Storage untuk sapaan personal
        localStorage.setItem("kreatifIDUser", username);

        // Arahkan ke halaman dashboard
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1500);
      } else {
        loginMessage.textContent = "ID atau Kata Sandi Salah. Coba lagi.";
        loginMessage.className = "message error";
      }
    });
  }

  // Logika Logout (Untuk dashboard.html dan galeri.html)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      // Bersihkan ID saat logout
      localStorage.removeItem("kreatifIDUser");
    });
  }
});
