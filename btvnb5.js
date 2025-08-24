// Lấy dữ liệu từ localStorage khi tải trang
document.getElementById("storedInfo").innerText = `Name: ${
  localStorage.getItem("storedName") || ""
}\nEmail: ${localStorage.getItem("storedEmail") || ""}`;

// Xử lý khi form được submit
document.getElementById("myForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  localStorage.setItem("storedName", name);
  localStorage.setItem("storedEmail", email);
  document.getElementById(
    "storedInfo"
  ).innerText = `Name: ${name}\nEmail: ${email}`;
});
