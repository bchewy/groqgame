/**
 * String utility functions for common string operations
 * This module provides various helper functions for string manipulation
 */

/**
 * Capitalizes the first letter of a given string
 * @param inputString - The string to capitalize
 * @returns A new string with the first letter capitalized
 */
export function capitalizeFirstLetter(inputString: string): string {
  // Check if the input string is empty or null
  if (inputString === null || inputString === undefined || inputString.length === 0) {
    return inputString;
  }
  
  // Get the first character and convert it to uppercase
  const firstCharacter = inputString.charAt(0).toUpperCase();
  
  // Get the rest of the string and keep it as is
  const remainingString = inputString.slice(1);
  
  // Combine the capitalized first character with the rest
  const result = firstCharacter + remainingString;
  
  return result;
}

/**
 * Reverses the order of characters in a string
 * @param inputString - The string to reverse
 * @returns A new string with characters in reverse order
 */
export function reverseString(inputString: string): string {
  // Handle edge cases
  if (inputString === null || inputString === undefined) {
    return inputString;
  }
  
  // Convert string to array, reverse it, then join back to string
  const stringArray = inputString.split('');
  const reversedArray = stringArray.reverse();
  const reversedString = reversedArray.join('');
  
  return reversedString;
}

/**
 * Checks if a string is a palindrome (reads the same forwards and backwards)
 * @param inputString - The string to check
 * @returns True if the string is a palindrome, false otherwise
 */
export function isPalindrome(inputString: string): boolean {
  // Handle null or undefined input
  if (inputString === null || inputString === undefined) {
    return false;
  }
  
  // Convert to lowercase and remove spaces for comparison
  const cleanedString = inputString.toLowerCase().replace(/\s/g, '');
  
  // Check if the cleaned string is empty
  if (cleanedString.length === 0) {
    return true; // Empty string is considered a palindrome
  }
  
  // Compare the string with its reverse
  const reversedString = reverseString(cleanedString);
  const isPalindromeResult = cleanedString === reversedString;
  
  return isPalindromeResult;
}

/**
 * Truncates a string to a specified length and adds ellipsis if needed
 * @param inputString - The string to truncate
 * @param maxLength - The maximum length of the resulting string
 * @returns The truncated string with ellipsis if truncated
 */
export function truncateString(inputString: string, maxLength: number): string {
  // Validate input parameters
  if (inputString === null || inputString === undefined) {
    return inputString;
  }
  
  if (maxLength < 0) {
    throw new Error('Maximum length cannot be negative');
  }
  
  // If the string is already shorter than maxLength, return as is
  if (inputString.length <= maxLength) {
    return inputString;
  }
  
  // Truncate and add ellipsis
  const truncatedString = inputString.substring(0, maxLength);
  const resultWithEllipsis = truncatedString + '...';
  
  return resultWithEllipsis;
}

/**
 * Counts the number of words in a string
 * @param inputString - The string to count words in
 * @returns The number of words in the string
 */
export function countWords(inputString: string): number {
  // Handle null or undefined input
  if (inputString === null || inputString === undefined) {
    return 0;
  }
  
  // Split by whitespace and filter out empty strings
  const wordsArray = inputString.trim().split(/\s+/);
  const nonEmptyWords = wordsArray.filter(word => word.length > 0);
  const wordCount = nonEmptyWords.length;
  
  return wordCount;
}

/**
 * Removes all whitespace characters from a string
 * @param inputString - The string to remove whitespace from
 * @returns A new string with all whitespace removed
 */
export function removeWhitespace(inputString: string): string {
  // Handle null or undefined input
  if (inputString === null || inputString === undefined) {
    return inputString;
  }
  
  // Use regular expression to remove all whitespace
  const result = inputString.replace(/\s/g, '');
  
  return result;
}
