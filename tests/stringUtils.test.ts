import { capitalizeFirstLetter, reverseString, isPalindrome, truncateString, countWords, removeWhitespace } from '../src/stringUtils';

describe('String Utils', () => {
  describe('capitalizeFirstLetter', () => {
    test('should capitalize first letter of a string', () => {
      expect(capitalizeFirstLetter('hello')).toBe('Hello');
      expect(capitalizeFirstLetter('world')).toBe('World');
    });

    test('should handle empty string', () => {
      expect(capitalizeFirstLetter('')).toBe('');
    });

    test('should handle single character', () => {
      expect(capitalizeFirstLetter('a')).toBe('A');
    });
  });

  describe('reverseString', () => {
    test('should reverse a string', () => {
      expect(reverseString('hello')).toBe('olleh');
      expect(reverseString('world')).toBe('dlrow');
    });

    test('should handle empty string', () => {
      expect(reverseString('')).toBe('');
    });

    test('should handle single character', () => {
      expect(reverseString('a')).toBe('a');
    });
  });

  describe('isPalindrome', () => {
    test('should identify palindromes', () => {
      expect(isPalindrome('racecar')).toBe(true);
      expect(isPalindrome('level')).toBe(true);
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
    });

    test('should identify non-palindromes', () => {
      expect(isPalindrome('hello')).toBe(false);
      expect(isPalindrome('world')).toBe(false);
    });

    test('should handle empty string', () => {
      expect(isPalindrome('')).toBe(true);
    });
  });

  describe('truncateString', () => {
    test('should truncate long strings', () => {
      expect(truncateString('hello world', 5)).toBe('hello...');
      expect(truncateString('very long string', 10)).toBe('very long ...');
    });

    test('should not truncate short strings', () => {
      expect(truncateString('hi', 5)).toBe('hi');
    });

    test('should handle exact length', () => {
      expect(truncateString('hello', 5)).toBe('hello');
    });
  });

  describe('countWords', () => {
    test('should count words correctly', () => {
      expect(countWords('hello world')).toBe(2);
      expect(countWords('one two three four')).toBe(4);
    });

    test('should handle empty string', () => {
      expect(countWords('')).toBe(0);
    });

    test('should handle multiple spaces', () => {
      expect(countWords('hello    world')).toBe(2);
    });
  });

  describe('removeWhitespace', () => {
    test('should remove all whitespace', () => {
      expect(removeWhitespace('hello world')).toBe('helloworld');
      expect(removeWhitespace('a b c d')).toBe('abcd');
    });

    test('should handle empty string', () => {
      expect(removeWhitespace('')).toBe('');
    });
  });
});
