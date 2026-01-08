// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed

const  reverseString = (str) =>{
  return str.split("").reverse().join("");
}



// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string

const arrayOfVowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
const countVowels = (str) => {
  return str.split("").reduce((count, char) => {
    if (arrayOfVowels.includes(char)) {
      return count + 1;
    } else {
      return count;
    }}, 0);
};



// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).


const isPalindrome = (str) => {

  const reversedStr = str.split("").reverse().join("");
  return str === reversedStr; 

}



// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.


const maxNum = (numbers) => {
  return Math.max(...numbers)
};



// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

const removeDuplicate = (numbers) => {
  const uniqueNumbers = new Set(numbers);
  return [...uniqueNumbers]
};




// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

const sumOfArray = (arr) => {
 return arr.reduce((sum,num)=>sum+num,0)
  
}

const findEven = (arr) => {
  let even = []
  for (let i = 0; i < arr.length; i++) {
    if(arr[i] % 2 === 0){
      even.push(arr[i])
    }
  }
  return even
};


// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

const capitalizeFirstLetter = (str) => {
  return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}


// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
const factorial = (num) => {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
} 


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.


const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
