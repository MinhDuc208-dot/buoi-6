function getPositiveInteger() {
  let n = prompt("Enter a positive integer:");
  n = parseInt(n);

  while (isNaN(n) || n <= 0) {
    n = prompt("Invalid input! Please enter a positive integer:");
    n = parseInt(n);
  }
  return n;
}

function calculateSums(n) {
  let evenSum = 0;
  let oddSum = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      evenSum += i;
    } else {
      oddSum += i;
    }
  }

  console.log(`Sum of even numbers from 1 to ${n}: ${evenSum}`);
  console.log(`Sum of odd numbers from 1 to ${n}: ${oddSum}`);
}

let number = getPositiveInteger();
calculateSums(number);
