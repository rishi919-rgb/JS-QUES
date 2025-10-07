// // QUESTION1
// let sub1 = 35;
// let sub2 = 92;
// let sub3 = 78;
// let sub4 = 88;
// let sub5 = 90;

// let marks = sub1 + sub2 + sub3 + sub4 + sub5;
// let percentage = (marks / 500) * 100;

// console.log("Total Marks: " + marks);
// console.log("Percentage: " + percentage.toFixed(2));

// if (percentage >= 90) {
//   console.log("Grade: A");
// } else if (percentage >= 80) {
//   console.log("Grade: B");
// } else if (percentage >= 70) {
//   console.log("Grade: C");
// } else if (percentage >= 60) {
//   console.log("Grade: D");
// } else {
//   console.log("Fail");
// }

// // QUESTION2
// let unit = 350;

// let bill = 0;

// if (unit <= 100) {
//   bill = units * 5;
// } else if (unit <= 300) {
//   bill = (100 * 5) + ((unit - 100) * 7);
// } else {
//   bill = (100 * 5) + (200 * 7) + ((unit - 300) * 10);
// }

// console.log("Electricity Bill: " + bill);


// // QUESTION3
// let income = 850000; 
// let tax = 0;

// if (income <= 250000) {
//   tax = 0;
// } else if (income <= 500000) {
//   tax = (income - 250000) * 0.05;
// } else if (income <= 1000000) {
//   tax = (250000 * 0.05) + ((income - 500000) * 0.20);
// } else {
//   tax = (250000 * 0.05) + (500000 * 0.20) + ((income - 1000000) * 0.30);
// }

// console.log("Tax Payable: " + tax);


// // QUESTION4
// let age=19;
// if(age<18) console.log("Not Eligible to Vote");
// else if(age>=18) console.log("Eligible to Vote");
// else if (age<=0) console.log("Invalid Age");


// // QUESTION5
// let a=7;
// let b=9;
// let c=1;
// if(a>b && a>c) console.log(a+" is Greatest");
// else if(b>a && b>c) console.log(b+ " is Greatest");
// else console.log(c+ " is Greatest");


// // QUESTION6
// let c=27;
// if(c<0) console.log("Freezing Cold");
// else if(c>=0 && c<=15) console.log("Very Cold");
// else if(c>15 && c<26) console.log("Cold");
// else if(c>25 && c<36) console.log("Warm");
// else if(c>34) console.log("Hot");


// QUESTION7
let marks=65;
let income=400000;
if(marks>84 && income<300000) console.log("Full Scholarship");
else if(marks>69 && income<500000) console.log("Half Scholarship");
else console.log("Not eligible for scholarship");