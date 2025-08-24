// Hiển thị thông tin đã lưu từ localStorage khi tải trang
document.getElementById("storedInfo").innerText = `Tên đăng nhập: ${
  localStorage.getItem("storedUsername") || ""
}\nMật khẩu: ${localStorage.getItem("storedPassword") || ""}`;

// Xử lý khi form được submit
document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    localStorage.setItem("storedUsername", username);
    localStorage.setItem("storedPassword", password);
    document.getElementById(
      "storedInfo"
    ).innerText = `Tên đăng nhập: ${username}\nMật khẩu: ${password}`;
  });
