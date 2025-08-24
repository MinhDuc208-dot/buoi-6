const fruits = [
  "apple",
  "banana",
  "cherry",
  24,
  true,
  false,
  null,
  undefined,
  ["vegetable", 3],
];
let arr = [];
// Read method in Array
console.log(fruits);
console.log(fruits.length);
console.log(fruits[0]);

// Creat method in Array
arr.push("Orange", "Grapes", "Mango");
console.log(arr);

// Update method in Array
arr[1] = "Pineapple";
console.log(arr);

// Delete method in Array
// Tham số đầu tiên là vị trí bắt đầu
// Tham số thứ hai là số lượng phần tử cần xóa
arr.splice(1, 2); // Xóa phần tử tại vị trí 1
console.log(arr);

// Truy vấn các phần tử trong mảng
for (let i = 0; i <= fruits.length; i++) {
  console.log(fruits[i]);
}
// find method in Array
console.log(fruits[fruits.index0f("cherry")]);

// Object
let person = {
  name: "John",
  age: 30,
  address: "Ha Noi",
  isMarried: false,
  hobbies: ["reading", "traveling"],
};

// Read method in Object
console.log(person);
console.log(person.name);
console.log(person["age"]);

// Duyệt object
for (let key in person) {
  console.log(key);
}

// Create method in Object
person.job = "Developer";
person["gender"] = "Male";
console.log(person);

// Delete method in Object
delete person.isMarried;
console.log(person);

// Tìm kiếm trong Object
// Cách 1 : Sử dụng toán tử in
if ("country" in person) {
  console.log("Age exists in person object");
} else {
  console.log("Age does not exist in person");
}
// Cách 2 : Sử dụng has0wnProperty
if (person.has0wnProperty("name")) {
  console.log("Name exists in person object");
}
// DOM
console.log("----------DOM----------");
// Truy cập vào phần tử DOM
let elementP = document.getElementsByTagName("p")[0];
elementP.innerText = "Hello, World"; // Cập nhật nội dung
elementP.style.color = "red";

let name_El = document.getElementsByClassName("Name");
let name_El_2 = document.querySelector("#age");
console.log(name_El_2);

// Create new element
let newDiv = document.createElement("div");
newDiv.innerText = "This is a new div element";
newDiv.style.fontStyle = "italic";

document.body.appendChild(newDiv); // Thêm phần tử mới vào
