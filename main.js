//removing duplicate numbers from an array (Q1)
let arr = [1, 2, 3, 4, 5, 1, 2, 3];
let arrRemove = [...new Set(arr)];
console.log(arrRemove);
  



// reverse a string from variable (Q2)
let str = "Avais";
let strReverse = str.split("").reverse().join("");
console.log(strReverse);

//even/odd numbers from an array (Q3)
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let evenNumbers = arr2.filter(num => num % 2 === 0);
let oddNumbers = arr2.filter(num => num % 2 !== 0);
console.log("Even numbers: " + evenNumbers);
console.log("Odd numbers: " + oddNumbers);


// find the lagest number from an array (Q4)
let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let largestNumber = Math.max(...arr3);
console.log("Largest number: " + largestNumber);


//check vowel from veriable how many vowels are there (Q5)
let str2 = "Avais";
let vowelCount = (str2.match(/[aeiouAEIOU]/g) || []).length;
console.log("Number of vowels: " + vowelCount);

//captialize the first letter of each word in a string (Q6)
let str3 = "hello world";
let capitalizedStr = str3.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
console.log(capitalizedStr);

//remove falsy values from an array (Q7)
let arr4 = [0, 1, false, 2, '', 3, null, 4, undefined, 5];
let truthyArr = arr4.filter(Boolean);
console.log(truthyArr);

//array sum adding all the number of array (Q8)
let arr5 = [1, 2, 3, 4, 5];
let sum = arr5.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of array: " + sum);

//find the missing number from an array (Q9)
let arr6 = [1, 2, 3, 5];
let missingNumber = 15 - arr6.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Missing number: " + missingNumber);



