// function 1: calculating tax
// calculate a 10% tax on a given amount
// {number} amount - The monetary value.
 // returns {number} The calculated tax value (10% of the amount).

function calculateTax(amount) {
    // 10% tax is 0.10 * amount
    return amount * 0.10;
}
// Function 2: convertToUpperCase
//Converts a string to all uppercase characters.
//{string} text - The input string.
 //returns {string} The input string converted to uppercase.

 function convertToUpperCase(text) {
    return text.toUpperCase();
}

// Function 3: findMaximum
//{number} num1 - The first number.
// //{number} num2 - The second number.
//{number} The larger of the two numbers.
function findMaximum(num1, num2) {
    return Math.max(num1, num2);
}

//Alternative Function 3: findMaximum
if (num1 > num2) {
        return num1;
    } else {
        return num2;
    }

    // Function 4: isPalindrome
   // Checks if a string is a palindrome (reads the same forwards and backwards), ignoring case.
 if ("the string is a palindrome") = {boolean} true, 
   else = false 

function isPalindrome(word) {
    // 1. Convert the word to lowercase to ensure case-insensitivity.
    const lowerCaseWord = word.toLowerCase();

    // 2. Reverse the string:
    //    - split('') turns the string into an array of characters.
    //    - reverse() reverses the array.
    //    - join('') turns the array back into a string.
    const reversedWord = lowerCaseWord.split('').reverse().join('');

    // 3. Compare the original (lowercase) word with the reversed word.
    return lowerCaseWord === reversedWord;
}

// Function 5: calculateDiscountedPrice
//Calculates the price after applying a percentage discount.
//@param {number} originalPrice - The initial price.
  //@param {number} discountPercentage - The discount as a percentage (e.g., 20 for 20%).
 //@returns {number} The final price after the discount.

function calculateDiscountedPrice(originalPrice, discountPercentage) 
{
    // Calculate the discount amount.
    // Convert percentage (e.g., 20) to a decimal (0.20) by dividing by 100.

    const discountAmount = originalPrice * (discountPercentage / 100);
    const discountedPrice = originalPrice - discountAmount;

    return discountedPrice;
}