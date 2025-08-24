let a = 5;
let b = 4;
let s = a * b;

console.log("Dien tich hinh chu nhat la:", s);

// function dientich(name, age, address) {
//   console.log("Hello" + name);
//   console.log("Tuoi" + age);
//   console.log("Dia chi" + address);
// }

// dientich("Duong", 20, "Hai phong");
// dientich("Binh", 33, "Ha Noi");

//function kieu 1
function dientich(a,b) {
    return a * b;
}

console.log(dientich(5,6)) {
    return a + b;
}
// dienticgCN(5,6);
console.log("Dien tich hinh chu nhat 1:" + dientichCN(5,6));
console.log("Dien tich hinh chu nhat 2:" + dientichCN(10,2));
//function kieu 2
let S = function (a,b) {
    return a * b;
};
console.log(s(3,4));
//dientichCN(5,6);

//arrow function
const DT = (a,b) => a * b;
console.log(DT(2,3));

// viết function tính tổng từ 1 đến n
function tinh_tong(n) {
    let s = 0;
    for (let i = 1; i <= n; i++) {
        s += i;
    }
    return s;
}

console.log("Tổng từ 1 đến n là:", tinh_tong(3));

let firsName = document.getElenmentById("fname");
let btnSubmit = document.querySelector("#btn-submit");
let lastName = document.querySelector("#lname");

btnSubmit.addEventListener("click", function (e) {
    e.preventDefault();
    console.log(firsName.value);
    console.log(lastName.value);
});