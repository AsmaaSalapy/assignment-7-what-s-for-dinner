// ---------- 1. Personalized Greeting ----------

/* let name = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));
let birthYear = 2026 - age;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
 */

// ---------- 2. Currency Converter ----------
/*
let egp = Number(prompt("Enter amount in EGP:"));
let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;
console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");
*/
 
// ---------- 3. Even or Odd Checker ----------
/*
let num3 = Number(prompt("Enter a number:"));
if (num3 % 2 === 0) {
  console.log(num3 + " is an even number");
} else {
  console.log(num3 + " is an odd number");
}
*/
 
// ---------- 4. Time of Day Greeting ----------
/*
let hour = 14;
if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}
*/
 
// ---------- 5. Average Score Calculator ----------
/*
let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));
let average = (score1 + score2 + score3) / 3;
let status = "Fail";
if (average >= 50) {
  status = "Pass";
}
console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/
 
// ---------- 6. Simple Calculator ----------
/*
let n1 = Number(prompt("Enter first number:"));
let n2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let result;
switch (operator) {
  case "+":
    result = n1 + n2;
    break;
  case "-":
    result = n1 - n2;
    break;
  case "*":
    result = n1 * n2;
    break;
  case "/":
    result = n1 / n2;
    break;
}
console.log(n1 + " " + operator + " " + n2 + " = " + result);
*/
 
// ---------- 7. Multiplication Table ----------
/*
let num7 = Number(prompt("Enter a number:"));
let table = "";
for (let i = 1; i <= 10; i++) {
  table += num7 + " x " + i + " = " + num7 * i + "\n";
}
console.log(table);
*/
 
// ---------- 8. Even Numbers Printer ----------
/*
let evens = "";
for (let i = 2; i <= 10; i += 2) {
  evens += i;
}
console.log(evens);
*/
 
// ---------- 9. Factorial Calculator ----------
/*
let factorial = 1;
for (let i = 5; i >= 1; i--) {
  factorial *= i;
}
console.log(factorial);
*/
 
// ---------- 10. Smallest Integer Finder ----------
/*
let n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);
*/
 
// ---------- 11. Value Swapper ----------
/*
let a11 = Number(prompt("Enter first number:"));
let b11 = Number(prompt("Enter second number:"));
a11 = a11 + b11;
b11 = a11 - b11;
a11 = a11 - b11;
console.log("After Swapping: num1=" + a11 + ", num2=" + b11);
*/
 
// ---------- 12. Movie Access Checker ----------
/*
let age12 = Number(prompt("Enter your age:"));
let hasTicket = Boolean(prompt("Do you have a ticket? (yes/no)") === "yes");
let access = age12 >= 18 || hasTicket;
console.log("Access granted: " + access);
*/
 
// ---------- 13. Largest Number Finder ----------
/*
let a13 = Number(prompt("Enter first number:"));
let b13 = Number(prompt("Enter second number:"));
let c13 = Number(prompt("Enter third number:"));
let largest;
if (a13 >= b13) {
  if (a13 >= c13) {
    largest = a13;
  } else {
    largest = c13;
  }
} else {
  if (b13 >= c13) {
    largest = b13;
  } else {
    largest = c13;
  }
}
console.log("Largest number is: " + largest);
*/
 
// ---------- 14. Salary Calculator ----------
/*
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));
let regular;
let overtime;
if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
*/
 
// ---------- 15. BMI Calculator ----------
/*
let weight = Number(prompt("Enter weight (kg):"));
let height = Number(prompt("Enter height (m):"));
let bmi = weight / (height * height);
let category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/
 
// ---------- 16. Shopping Cart Total ----------
/*
let amount = Number(prompt("Enter purchase amount:"));
let tax = amount * 0.10;
let discount = 0;
if (amount > 100) {
  discount = amount * 0.05;
}
let finalPrice = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/
 
// ---------- 17. ATM Simulator ----------
/*
let currentBalance = Number(prompt("Enter your current balance:"));
let operation = prompt("Choose operation: 1: Balance, 2: Withdraw, 3: Deposit");
switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
    currentBalance -= withdrawAmount;
    console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
    break;
  case "3":
    let depositAmount = Number(prompt("Enter amount to deposit:"));
    currentBalance += depositAmount;
    console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
    break;
}
*/
 
// ---------- 18. FizzBuzz ----------
/*
let output = "";
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    output += "FizzBuzz ";
  } else if (i % 3 === 0) {
    output += "Fizz ";
  } else if (i % 5 === 0) {
    output += "Buzz ";
  } else {
    output += i + " ";
  }
}
console.log(output);
*/
 
// ---------- 19. Star Pattern Printer ----------
/*
let rows = Number(prompt("Enter number of rows:"));
let pattern = "";
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  pattern += line + "\n";
}
console.log(pattern);
*/
 
// ---------- 20. Sum of Digits ----------
/*
let digits = prompt("Enter a number:");
let sum = 0;
for (let i = 0; i < digits.length; i++) {
  sum += Number(digits[i]);
}
console.log("Sum of digits: " + sum);
*/
 