import { calculateFactorial, getFibonacciNumber, isPrimeNumber, calculateGCD, calculateLCM, isEvenNumber, calculatePower } from '../src/mathUtils';

describe('Math Utils', () => {
  describe('calculateFactorial', () => {
    test('should calculate factorial correctly', () => {
      expect(calculateFactorial(0)).toBe(1);
      expect(calculateFactorial(1)).toBe(1);
      expect(calculateFactorial(5)).toBe(120);
      expect(calculateFactorial(4)).toBe(24);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calculateFactorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });
  });

  describe('getFibonacciNumber', () => {
    test('should calculate Fibonacci numbers correctly', () => {
      expect(getFibonacciNumber(0)).toBe(0);
      expect(getFibonacciNumber(1)).toBe(1);
      expect(getFibonacciNumber(5)).toBe(5);
      expect(getFibonacciNumber(10)).toBe(55);
    });

    test('should throw error for negative positions', () => {
      expect(() => getFibonacciNumber(-1)).toThrow('Fibonacci sequence is not defined for negative positions');
    });
  });

  describe('isPrimeNumber', () => {
    test('should identify prime numbers', () => {
      expect(isPrimeNumber(2)).toBe(true);
      expect(isPrimeNumber(3)).toBe(true);
      expect(isPrimeNumber(17)).toBe(true);
      expect(isPrimeNumber(29)).toBe(true);
    });

    test('should identify non-prime numbers', () => {
      expect(isPrimeNumber(1)).toBe(false);
      expect(isPrimeNumber(4)).toBe(false);
      expect(isPrimeNumber(15)).toBe(false);
      expect(isPrimeNumber(25)).toBe(false);
    });
  });

  describe('calculateGCD', () => {
    test('should calculate GCD correctly', () => {
      expect(calculateGCD(12, 8)).toBe(4);
      expect(calculateGCD(15, 25)).toBe(5);
      expect(calculateGCD(7, 5)).toBe(1);
    });

    test('should handle zero values', () => {
      expect(calculateGCD(0, 5)).toBe(5);
      expect(calculateGCD(5, 0)).toBe(5);
    });
  });

  describe('calculateLCM', () => {
    test('should calculate LCM correctly', () => {
      expect(calculateLCM(12, 8)).toBe(24);
      expect(calculateLCM(15, 25)).toBe(75);
      expect(calculateLCM(7, 5)).toBe(35);
    });

    test('should handle zero values', () => {
      expect(calculateLCM(0, 5)).toBe(0);
      expect(calculateLCM(5, 0)).toBe(0);
    });
  });

  describe('isEvenNumber', () => {
    test('should identify even numbers', () => {
      expect(isEvenNumber(2)).toBe(true);
      expect(isEvenNumber(4)).toBe(true);
      expect(isEvenNumber(0)).toBe(true);
    });

    test('should identify odd numbers', () => {
      expect(isEvenNumber(1)).toBe(false);
      expect(isEvenNumber(3)).toBe(false);
      expect(isEvenNumber(5)).toBe(false);
    });
  });

  describe('calculatePower', () => {
    test('should calculate positive powers', () => {
      expect(calculatePower(2, 3)).toBe(8);
      expect(calculatePower(5, 2)).toBe(25);
      expect(calculatePower(3, 4)).toBe(81);
    });

    test('should calculate negative powers', () => {
      expect(calculatePower(2, -2)).toBe(0.25);
      expect(calculatePower(3, -1)).toBe(1/3);
    });

    test('should handle zero exponent', () => {
      expect(calculatePower(5, 0)).toBe(1);
    });
  });
});
