// Khai báo biến theo yêu cầu
var city = "Hà Nội";
let age = 25;
const PI = 3.14;

// Khai báo các biến bổ sung với giá trị thích hợp
let temperature = 28.5; // Nhiệt độ ở Hà Nội, ví dụ 28.5°C
let greeting = "Hello, welcome to Hà Nội!"; // Chuỗi chào mừng
let isJavascriptFun = true; // Boolean, JavaScript thường được coi là thú vị
let nothing = null; // Giá trị null
let notDefined; // Biến không xác định (undefined)
let uniqueID = Symbol("id"); // Symbol cho ID duy nhất
let numbers = [1, 2, 3, 4, 5]; // Mảng số
let person = {
  // Object mô tả một người
  name: "Nguyễn Văn A",
  age: 25,
  city: "Hà Nội",
};

// Xử lý greetingUppercase và greetingReplaced
let greetingUppercase = greeting.toUpperCase(); // Chuyển greeting thành in hoa
let greetingReplaced = greeting.replace("Hello", "Good afternoon"); // Thay "Hello" bằng "Good afternoon"

// Kiểm tra kết quả (console.log để xem giá trị)
console.log("city:", city); // Hà Nội
console.log("age:", age); // 25
console.log("PI:", PI); // 3.14
console.log("temperature:", temperature); // 28.5
console.log("greeting:", greeting); // Hello, welcome to Hà Nội!
console.log("isJavascriptFun:", isJavascriptFun); // true
console.log("nothing:", nothing); // null
console.log("notDefined:", notDefined); // undefined
console.log("uniqueID:", uniqueID); // Symbol(id)
console.log("numbers:", numbers); // [1, 2, 3, 4, 5]
console.log("person:", person); // {name: "Nguyễn Văn A", age: 25, city: "Hà Nội"}
console.log("greetingUppercase:", greetingUppercase); // HELLO, WELCOME TO HÀ NỘI!
console.log("greetingReplaced:", greetingReplaced); // Good afternoon, welcome to Hà Nội!
