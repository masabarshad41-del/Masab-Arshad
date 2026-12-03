question-1
var number = Number(prompt("Enter a number:"));
if (number > 0){
    console.log(number + " is a positive number.");
}
else if (number < 0){
    console.log(number + " is a negative number.");
}
else {
    console.log("The number is zero.");
}

question-2
var number = Number(prompt("Enter a number:"));
if (number % 2 == 0){
    console.log(number + " is an even number.");
}
else {
    console.log(number + " is an odd number.");
}

question-3
var age = Number(prompt("Enter your age:"));
if (age < 0){
    console.log("Invalid age")
}
else if (age >= 18){
    console.log("You are eligible to vote")
}
else {
    console.log("You are note eligible to vote")
}

question-4
var firstNumber = Number(prompt("Enter first number:"));
var secondNumber = Number(prompt("Enter second number"));
var thirdNumber = Number(prompt("Enter third number"));
if (firstNumber >= secondNumber && firstNumber >= thirdNumber){
    console.log(firstNumber + " is the largest number.");
}
else if (secondNumber >= firstNumber && secondNumber >= thirdNumber){
    console.log(secondNumber + " is the largest number.");
}
else {
    console.log(thirdNumber + " is the largest number.");
}

question-5
var username = prompt("Enter your username");
var password = prompt("Enter your password");
if (username !== "admin"){
    console.log("Invalid Username");
}
else if (password !== "admin123"){
    console.log("Invalid Password");
}
else {
    console.log("Login Successful! Welcome Admin");
}

question-6
var percentage = Number(prompt("Enter your percentage:"));
if (percentage < 0 || percentage > 100){
    console.log("Invalid Percentage");
}
else if (percentage >= 90){
    console.log("Your Grade is A+");
}
else if (percentage >= 80){
    console.log("Your Grade is A");
}
else if (percentage >= 70){
    console.log("Your Grade is B");
}
else if (percentage >= 60){
    console.log("Your Grade is C");
}
else if (percentage >= 50){
    console.log("Your Grade is D");
}
else {
    console.log("Fail")
}

question-7
var purchaseAmount = Number(prompt("Enter your purchase amount"));
var discountPercentage = 0;
if (purchaseAmount < 0){
    console.log("Invalid Purchase Amount")
}
else if (purchaseAmount >= 10000) {
    discountPercentage = 20;
}
else if (purchaseAmount >= 5000) {
    discountPercentage = 10;
}
else if (purchaseAmount >= 2000) {
    discountPercentage = 5;
}
else {
    discountPercentage = 0;
}
if (purchaseAmount >= 0){
    var discountAmount = purchaseAmount * discountPercentage / 100;
    var finalAmount = purchaseAmount - discountAmount;
    console.log("Original Amount: Rs. " + purchaseAmount)
    console.log("Discount: " + discountPercentage + "%");
    console.log("Discount Amount: Rs. " + discountAmount);
    console.log("Final Amount: Rs. " + finalAmount);
}

question-8
var year = Number(prompt("Enter year"));
if (year % 400 == 0) {
    console.log(year + " is a Leap Year");
}
else if (year % 100 == 0) {
    console.log(year + " is not a Leap Year");
}
else if (year % 4 == 0) {
    console.log(year + " is a Leap Year");
}
else {
    console.log(year + " is not a Leap year");
}

question-9
var age = Number(prompt("Enter your age"));
var experience = Number(prompt("Enter your experience in years:"));
var javascriptKnowledge = prompt("Do you know javaScript? (yes/no)");
if (age < 0 || experience < 0){
    console.log("Invalid age or experience.");
}    
else if (age >= 18 && age <= 30 && experience >= 1 && javascriptKnowledge.toLowerCase() == "yes") {
    console.log("Congratulations! You are eligible to apply.");
}
else {
    console.log("Sorry! You do not meet the requirements.");
}

question-10
var balance = 25000;
var correctPin = 1234;
var pin = Number(prompt("Enter PIN:"));
var withdrawalAmount = Number(prompt("Enter AMount"));
if (pin != correctPin) {
    console.log("Invalid PIN.");
}
else if (withdrawalAmount <= 0) {
    console.log("Invalid Withdrawal Amount");
}
else if (withdrawalAmount > balance) {
    console.log("Insufficient Balance");
}
else if (withdrawalAmount % 500 != 0) {
    console.log("Amount must be a multiple o Rs. 500.");
}
else {
    balance = balance - withdrawalAmount;

    console.log("Withdrawal Successful");
    console.log("Withdrawal Amount: Rs. " + withdrawalAmount);
    console.log("Remaining Balance: Rs. " + balance);
}

question-11
var units = Number(prompt("Enter Units Consumed"));
var rate = 0;
var serviceCharges = 150;
if (isNaN(units) || units < 0){
    console.log("Invalid Units")
}
else {
    if (units <= 100){
        rate = 10;
    }
    else if (units <= 200){
        rate = 15;
    }
    else if (units <= 300){
        rate = 20;
    }
    else {
        rate = 25;
    }
     
     var electricityCharges = units * rate;
     var tax = electricityCharges * 5 / 100;
     var totalBill = electricityCharges + serviceCharges + tax;
     console.log("Electricity Charges: Rs. " + electricityCharges);
     console.log("Service Charges: Rs. " + serviceCharges);
     console.log("Tax: Rs. " + tax);
     console.log("Total Bill: Rs. " + totalBill);
    }

questio-12
var english = Number(prompt("Enter English Marks"));
var mathematics = Number(prompt("Enter Mathematics Marks"));
var science = Number(prompt("Enter Science Marks"));
var computer = Number(prompt("Enter computer marks"));
var urdu = Number(prompt("Enter Urdu Marks"));
var totalMarks = 500;
if (
    isNaN(english) || english < 0 || english > 100 ||
    isNaN(mathematics) || mathematics < 0 || mathematics > 100 ||
    isNaN(science) || science < 0 || science > 100 ||
    isNaN(computer) || computer < 0 || computer > 100 ||
    isNaN(urdu) || urdu < 0 || urdu > 100 
) {
    console.log("Invalid Marks");
}
else {
    var obtainedMarks = english + mathematics + science + computer + urdu;
    var percentage = obtainedMarks / totalMarks * 100;
    var grade;
    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }
    var result;

    if (english < 40 || mathematics < 40 || science < 40 || computer < 40 || urdu < 40) {
        result = "Fail";
    }
    else {
        result = "PASS";
    }
    console.log("Total Marks: " + totalMarks);
    console.log("Obtained Marks: " + obtainedMarks);
    console.log("Percentage: " + percentage + "%");
    console.log("Grade: " + grade);
    console.log("Result: " + result);
    }
question-13
var signal = prompt("Enter Traffic Signal Color");
signal = signal.toLowerCase();
if (signal == "red"){
    console.log("Stop");
}
else if (signal == "yellow") {
    console.log("Get ready");
}
else if (signal == "green") {
    console.log("Go");
}
else {
    console.log("Invalid Signal");
}

question-14
var age = Number(prompt("Enter your age"));
var dayType = prompt("Enter day type (weekday/weekend):");
var basePrice = 0;
var surcharge = 0;
if (isNaN(age) || age < 0) {
    console.log("Invalid age");
}
else if (dayType.toLowerCase() != "weekday" && dayType.toLowerCase() != "weekend") {
    console.log("Invalid Day Type");
}
else {
    if (age < 5) {
        basePrice = 0;
    }
    else if (age <= 12) {
        basePrice = 300;
    }
    else if (age <= 59) {
        basePrice = 700;
    }
    else {
        basePrice = 400;
    }
    if (dayType.toLowerCase() == "weekend" && basePrice > 0) {
        surcharge = 100;
    }
    var finalPrice = basePrice + surcharge;
    console.log("Base Ticket Price: Rs. " + basePrice);
    console.log("Weekend Surcharge: Rs. " + surcharge);
    console.log("Final Ticket Price: Rs. " + finalPrice);
    }
// question-15
var basicSalary = Number(prompt("Enter Basic Salary"));
var yearsOfService = Number(prompt("Enter Years of Service"));
var bonusPercentage = 0;
var taxPercentage = 0;
if (isNaN(basicSalary) || isNaN(yearsOfService) || basicSalary < 0 || yearsOfService < 0) {
    console.log("Invalid Salary or Years of Service");
}
else {
    if (yearsOfService < 1) {
        bonusPercentage = 0;
    }
    else if (yearsOfService < 3) {
        bonusPercentage = 5;
    }
    else if (yearsOfService < 5) {
        bonusPercentage = 10;
    }   
    else {
        bonusPercentage = 15;
    }
    if (basicSalary >= 100000) {
        taxPercentage = 5;
    }
    else {
        taxPercentage = 2;
    }
    var bonus = basicSalary * bonusPercentage / 100;
    var tax = basicSalary * taxPercentage / 100;
    var finalSalary = basicSalary + bonus - tax;
    console.log("Basic Salary: Rs. " + basicSalary);
    console.log("Bonus: Rs. " + bonus);
    console.log("Tax: Rs. " + tax);
    console.log("Final Salary: Rs. " + finalSalary);
}





