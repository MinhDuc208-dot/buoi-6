// 1. Khai báo biến String và thực hiện các thao tác chuỗi
let myString = "Xin chào, đây là Hà Nội!";
console.log("Chuỗi gốc:", myString);

// Nối chuỗi
let concatenatedString = myString + " Thủ đô Việt Nam.";
console.log("Chuỗi sau khi nối:", concatenatedString);

// Cắt chuỗi (substring) từ vị trí 0 đến 9
let substring = myString.substring(0, 9);
console.log("Chuỗi sau khi cắt (0-9):", substring);

// Tìm độ dài chuỗi
let stringLength = myString.length;
console.log("Độ dài chuỗi:", stringLength);

// 2. Nhập chuỗi từ người dùng và in hoa (giả lập nhập liệu)
let userInput = "Hello, welcome to my city!"; // Giả lập dữ liệu nhập
let upperCaseInput = userInput.toUpperCase();
console.log("Chuỗi nhập vào in hoa:", upperCaseInput);

// 3. Khai báo biến tên và tuổi, in thông báo
let userName = "Nguyễn Văn A";
let userAge = 25;
console.log(`Tên của bạn là ${userName} và bạn ${userAge} tuổi`);

// 4. Nhận câu từ người dùng, đếm số ký tự
let userSentence = "Tôi yêu thích lập trình JavaScript!"; // Giả lập câu nhập
let sentenceLength = userSentence.length;
console.log("Câu nhập vào:", userSentence);
console.log("Độ dài câu:", sentenceLength);

// Code để nhập liệu thực tế trong trình duyệt (bỏ comment để sử dụng)
// let userInputPrompt = prompt("Nhập một chuỗi:");
// console.log("Chuỗi nhập vào in hoa:", userInputPrompt.toUpperCase());

// let userSentencePrompt = prompt("Nhập một câu:");
// console.log("Câu nhập vào:", userSentencePrompt);
// console.log("Độ dài câu:", userSentencePrompt.length);
