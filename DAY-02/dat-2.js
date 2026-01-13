let a = 5;
let b = 10;
let c = 20;

if (a >= b && a >= c) {
    console.log(a);

} else if (b >= a && b >= c) {
    console.log(b);

} else {
    console.log(c);

}

let num = 202

if (num <= 0) {
    console.log("negative");
} else {
    console.log("positive");

}


let units = 230;
let bill = 0;


if (units <= 100) {
    bill = units * 5

} else if (units <= 200) {
    bill = (100 * 5) + ((units - 100) * 7)

} else if (units <= 300) {
    bill = (100 * 5) + (100 * 7) + ((units - 200) * 10)

} else {
    bill = (100 * 5) + (100 * 7) + (100 * 100) + ((units - 300) * 12)
}

console.log("Total Bill = " + bill);


let alphabets = "e";

if (alphabets === "a" || alphabets === "e" || alphabets === "i" || alphabets === "o" || alphabets === "u") {
    console.log("Vowel");

} else {
    console.log("Consunats");

}

let year = 4000;

if (year % 400 === 0) {
    console.log("This is leap yea again");

}
else if (year % 100 === 0) {
    console.log("This is not leap year");

} else if (year % 4 === 0) {
    console.log("It is a leap year ");

}
else {
    console.log("This is normal year");

}

let charectors = "A"

if (charectors >= "A" && charectors <= "Z") {
    console.log("this is UpperCase");

} else if (charectors >= "a" && charectors <= "z") {
    console.log("this is Lowercase");

} else if (charectors >= "0" && charectors <= "9") {
    console.log("Digit");

} else {
    console.log("Special Character");

}


let sides1 = 4;
let sides2 = 1;
let sides3 = 5;


if ((sides1 * sides1) + (sides2 * sides2) === (sides3 * sides3)) {
    console.log("Right-angled");

} else if (sides1 === sides2 && sides2 === sides3) {
    console.log("Equilateral");


} else if (sides1 === sides2 || sides2 === sides3 || sides1 === sides3) {
    console.log("Isosceles Triangle");

} else {
    console.log("Scalene");

}



let income = 750000
let tax = 0;


if (income <= 250000) {
    tax = 0;
}
else if (income <= 500000) {
    tax = (income - 250000) * 0.05;
}
else if (income <= 1000000) {
    tax = (250000 * 0.05) + ((income - 500000) * 0.20);
}
else {
    tax = (250000 * 0.05) + (500000 * 0.20) + ((income - 1000000) * 0.30);
}

console.log("Tax = ₹" + tax);
