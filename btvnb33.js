// Function to generate number triangle
function printNumberTriangle(n) {
  // Validate input
  if (isNaN(n) || n <= 0) {
    console.log("Please enter a positive integer");
    return;
  }

  // Generate triangle
  for (let i = 1; i <= n; i++) {
    let line = "";
    // Add spaces
    for (let j = 1; j <= n - i; j++) {
      line += " ";
    }
    // Add numbers
    for (let k = 1; k <= i; k++) {
      line += k;
    }
    console.log(line);
  }
}

// Function to generate palindromic string
function generatePalindrome(str) {
  // Validate input
  if (!str || typeof str !== "string") {
    console.log("Please enter a valid string");
    return;
  }

  let palindrome = str;
  // Add characters in reverse order (excluding the last one)
  for (let i = str.length - 2; i >= 0; i--) {
    palindrome += str[i];
  }
  console.log(palindrome);
}

// Test the functions
console.log("Number Triangle for input 5:");
printNumberTriangle(5);

console.log("\nPalindrome for input 'abc':");
generatePalindrome("abc");
