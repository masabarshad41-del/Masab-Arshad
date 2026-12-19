// Question 01 
// for (var i = 1 ; i <= 100; i++) {
//     console.log(i);
// }
// Question 02
// for (var i = 50 ; i >= 1; i--) {
//     console.log(i);
// }
// Question 03
// console.log("Even Numbers");
// for (var i = 1; i <= 50; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }
// console.log("Odd Numbers");
// for (var i = 1; i <= 50; i++) {
//     if (i % 2 != 0) {
//         console.log(i);
//     }
// }
// Question 04
// var number = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//     var result = number * i;
//     console.log(number + " * " + i + " = " + result);
// }
// Question 05
// var number = Number(prompt("Enter a positive integer"));
// var sum = 0;
// for (var i = 1; i <= number; i++) {
//     sum = sum + i;
// }
// console.log("Sum = " + sum);
// Question 06
// var students = ["Ali", "Ahmed", "Sara", "Hamza", "Usman", "Bilal", "Zain", "Ayesha",];
// for (var i = 0; i < students.length; i++) {
//     console.log((i + 1) + ". " + students[i]);
// }
// Question 07
// var number = [45, 12, 89, 3, 67, 22, 91, 10];
// var largest = number [0];
// var smallest = number [0];
// for (var i = 1; i < number.length; i++) {
//     if (number[i] > largest) {
//         largest = number[i];
//     }
//     if (number[i] < smallest) {
//         smallest = number[i];
//     }
// }
// console.log("Largest:" + largest);
// console.log("Smallest:" + smallest);
// Question 08
// var fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
// for (var i = fruits.length - 1; i >= 0; i--) {
//     console.log(fruits[i]);
// }
// Question 09
// var marks = [85, 42, 67, 30, 90, 55, 25, 78];
// var passingMarks = [];
// for (var i = 0; i < marks.length; i++) {
//     if (marks[i] >= 50) {
//         passingMarks.push(marks[i]);
//     }
// }
// console.log("Passing Marks: " + passingMarks);
// console.log("Total Passsed: " + passingMarks.length);
// Question 10
// var prices = [1200, 850, 430, 1600, 990];
// var total = 0
// for (var i = 0; i <prices.length; i++) {
//     total = total + prices[i];
// }
// var average = total / prices.length;
// console.log("Total:", total);
// console.log("Average:", average);
// Question 11
// var students = ["Ali", "Ahmed", "Sara", "Hamza", "Ayesha"];
// var searchName = (prompt("Enter Name"));
// var found = false;
// for (var i = 0; i < students.length; i++) {
//     if (students[i] === searchName) {
//         found = true;
//         break;
//     }
// }
// if (found === true) {
//     console.log("Student Found");
// }
// else {
//     console.log("Student Not Found");
// }
// Question 12
// var numbers = [10, 25, 40, 55, 70, 85, 100];
// var searchNumber = Number(prompt("Enter Number:"));
// var found = false;
// for (var i = 0; i < numbers.length; i++) {
//     if (numbers[i] === searchNumber) {
//         found = true;
//         console.log("Number found at index", i);
//         break;
//     }
// }
// if (found === false) {
//     console.log("Number not found.");
// }
// // Question 13
// var numbers = [12, -5, 0, 18, -9, 25, 0, -3, 40];
// var positive = [];
// var negative = [];
// var zeros = [];
// for (var i = 0; i < numbers.length; i++) {
//     if (numbers[i] > 0) {
//          positive.push(numbers[i]);
//     }
//     else if (numbers[i] < 0) {
//         negative.push(numbers[i]);
//     }
//     else {
//         zeros.push(numbers[i]);
//     }
// }
// console.log("Positive: [" + positive.join(", ") + "]");
// console.log("Negative: [" + negative.join(", ") + "]");
// console.log("Zeros: [" + zeros.join(", ") + "]");
// Question 14
// var numbers = [10, 20, 10, 30, 20, 40, 30, 50];
// var unique = [];
// for (var i = 0; i < numbers.length; i++) {
//     var found = false;
//     for (var j = 0; j < unique.length; j++) {
//        if (numbers[i] === unique[j]) {
//         found = true;
//         break;
//        }
//     }
//     if (found === false) {
//         unique.push(numbers[i]);
//     }
// }
// console.log("Unique Numbers:", unique);
// Question 15
// for (var i = 1; i <= 5; i++) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }
// Question 16
// for (var i = 5; i >= 1; i--) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }
// Question 17
// for (var i = 1; i <= 5; i++) {
//     var pattern = "";
//     for (var j = 1; j <= i; j++) {
//         pattern += j;
//     }
//     console.log(pattern);
// }
// Question 18
// for (var i = 2; i <= 5; i++) {
//     console.log("Table of " + i);
//     for (var j = 1; j <= 10; j++) {
//         console.log(i + " x " + j + " = " + (i * j));
//     }
// }
// Question 19
// var students = ["Ali", "Sara", "Ahmed", "Ayesha", "Hamza"];
// var marks = [78, 92, 45, 88, 33];
// var passed = 0;
// var failed = 0;
// var total = 0;
// var highestMarks = marks[0];
// var topStudent = students[0];
// for (var i = 0; i < students.length; i++) {
//     total += marks[i];
//     if (marks[i] >= 50) {
//         console.log(students[i] + " - " + marks[i] + " - PASS");
//         passed++;
//     }
//     else {
//         console.log(students[i] + " - " + marks[i] + " - FAIL");
//         failed++;
//     }
//     if (marks[i] > highestMarks) {
//         highestMarks = marks[i];
//         topStudent = students[i];
//     }
// }
// var average = total / students.length;
// console.log("Total Students:" + students.length);
// console.log("Passed:" + passed);
// console.log("Failed:" + failed);
// console.log("Top Student:" + topStudent + " (" + highestMarks + ")");
// console.log("Class Average:" + average);
// Question 20
// var products = ["Keyboard", "Mouse", "Monitor", "USB", "Headphones",];
// var prices = [2500, 1200, 22000, 800, 3500];
// for (var i = 0; i < products.length; i++) {
//     console.log((i + 1) + ". " + products[i] + " - Rs. " + prices[i]);
// }
//     var productNumber = Number(prompt("Enter product number (1-5)"));
//     var quantity = Number(prompt("Enter quantity"));
// if (productNumber >= 1 && productNumber <= 5 && Number.isInteger(productNumber) && quantity > 0 &&
// Number.isInteger(quantity)) {
//     var selectedIndex = productNumber - 1;
//     var selectedproduct = products[selectedIndex];
//     var unitPrice = prices[selectedIndex];
//     var subtotal = unitPrice * quantity;
//     var discount = 0;
//     if (subtotal >= 5000) {
//         discount = subtotal * 10 / 100
//     }
//     var finalBill = subtotal - discount;
//     console.log("Product: " + selectedproduct);
//     console.log("Unit Price: " + unitPrice);
//     console.log("Quantity: " + quantity);
//     console.log("Subtotal: " + subtotal);
//     console.log("Discount: " + discount);
//     console.log("Final Bill: " + finalBill);
//     }
//    else {
//     console.log("Invalid product number or quantity!");
//    }
