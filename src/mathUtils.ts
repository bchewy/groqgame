/**
 * Mathematical utility functions for common math operations
 * This module provides various helper functions for mathematical calculations
 */

/**
 * Calculates the factorial of a given number
 * @param number - The number to calculate factorial for
 * @returns The factorial of the number
 */
export function calculateFactorial(number: number): number {
  // Handle edge cases
  if (number < 0) {
    throw new Error('Factorial is not defined for negative numbers');
  }
  
  if (number === 0 || number === 1) {
    return 1;
  }
  
  // Calculate factorial using iterative approach
  let result = 1;
  for (let i = 2; i <= number; i++) {
    result = result * i;
  }
  
  return result;
}

/**
 * Generates the nth Fibonacci number
 * @param position - The position in the Fibonacci sequence
 * @returns The Fibonacci number at the given position
 */
export function getFibonacciNumber(position: number): number {
  // Handle edge cases
  if (position < 0) {
    throw new Error('Fibonacci sequence is not defined for negative positions');
  }
  
  if (position === 0) {
    return 0;
  }
  
  if (position === 1) {
    return 1;
  }
  
  // Calculate Fibonacci using iterative approach
  let previousNumber = 0;
  let currentNumber = 1;
  
  for (let i = 2; i <= position; i++) {
    const nextNumber = previousNumber + currentNumber;
    previousNumber = currentNumber;
    currentNumber = nextNumber;
  }
  
  return currentNumber;
}

/**
 * Checks if a number is prime
 * @param number - The number to check
 * @returns True if the number is prime, false otherwise
 */
export function isPrimeNumber(number: number): boolean {
  // Handle edge cases
  if (number < 2) {
    return false;
  }
  
  if (number === 2) {
    return true;
  }
  
  if (number % 2 === 0) {
    return false;
  }
  
  // Check for divisors up to square root of the number
  const squareRoot = Math.sqrt(number);
  for (let i = 3; i <= squareRoot; i += 2) {
    if (number % i === 0) {
      return false;
    }
  }
  
  return true;
}

/**
 * Calculates the greatest common divisor of two numbers
 * @param number1 - The first number
 * @param number2 - The second number
 * @returns The greatest common divisor of the two numbers
 */
export function calculateGCD(number1: number, number2: number): number {
  // Handle edge cases
  if (number1 === 0 && number2 === 0) {
    throw new Error('GCD is not defined when both numbers are zero');
  }
  
  if (number1 === 0) {
    return Math.abs(number2);
  }
  
  if (number2 === 0) {
    return Math.abs(number1);
  }
  
  // Use Euclidean algorithm
  let a = Math.abs(number1);
  let b = Math.abs(number2);
  
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  
  return a;
}

/**
 * Calculates the least common multiple of two numbers
 * @param number1 - The first number
 * @param number2 - The second number
 * @returns The least common multiple of the two numbers
 */
export function calculateLCM(number1: number, number2: number): number {
  // Handle edge cases
  if (number1 === 0 || number2 === 0) {
    return 0;
  }
  
  // Calculate LCM using the formula: LCM(a,b) = (a * b) / GCD(a,b)
  const gcd = calculateGCD(number1, number2);
  const lcm = Math.abs(number1 * number2) / gcd;
  
  return lcm;
}

/**
 * Checks if a number is even
 * @param number - The number to check
 * @returns True if the number is even, false otherwise
 */
export function isEvenNumber(number: number): boolean {
  // A number is even if it's divisible by 2
  const remainder = number % 2;
  const isEven = remainder === 0;
  
  return isEven;
}

/**
 * Calculates the power of a number raised to an exponent
 * @param base - The base number
 * @param exponent - The exponent
 * @returns The result of base raised to the power of exponent
 */
export function calculatePower(base: number, exponent: number): number {
  // Handle edge cases
  if (exponent === 0) {
    return 1;
  }
  
  if (base === 0) {
    return 0;
  }
  
  // Calculate power using iterative approach
  let result = 1;
  const absoluteExponent = Math.abs(exponent);
  
  for (let i = 0; i < absoluteExponent; i++) {
    result = result * base;
  }
  
  // Handle negative exponents
  if (exponent < 0) {
    result = 1 / result;
  }
  
  return result;
}
