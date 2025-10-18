import { chunkArray, flattenArray, removeDuplicates, findIntersection, groupBy, sumArray } from '../src/arrayUtils';

describe('Array Utils', () => {
  describe('chunkArray', () => {
    test('should chunk array into smaller arrays', () => {
      expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(chunkArray([1, 2, 3, 4], 3)).toEqual([[1, 2, 3], [4]]);
    });

    test('should handle empty array', () => {
      expect(chunkArray([], 2)).toEqual([]);
    });

    test('should handle single element', () => {
      expect(chunkArray([1], 2)).toEqual([[1]]);
    });
  });

  describe('flattenArray', () => {
    test('should flatten nested arrays', () => {
      expect(flattenArray([1, [2, 3], [4, [5, 6]]])).toEqual([1, 2, 3, 4, 5, 6]);
      expect(flattenArray([[1, 2], [3, 4]])).toEqual([1, 2, 3, 4]);
    });

    test('should handle empty array', () => {
      expect(flattenArray([])).toEqual([]);
    });

    test('should handle already flat array', () => {
      expect(flattenArray([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('removeDuplicates', () => {
    test('should remove duplicate elements', () => {
      expect(removeDuplicates([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
      expect(removeDuplicates(['a', 'b', 'a', 'c'])).toEqual(['a', 'b', 'c']);
    });

    test('should handle empty array', () => {
      expect(removeDuplicates([])).toEqual([]);
    });

    test('should handle array with no duplicates', () => {
      expect(removeDuplicates([1, 2, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('findIntersection', () => {
    test('should find intersection of two arrays', () => {
      expect(findIntersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
      expect(findIntersection(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual(['b', 'c']);
    });

    test('should handle arrays with no intersection', () => {
      expect(findIntersection([1, 2], [3, 4])).toEqual([]);
    });

    test('should handle empty arrays', () => {
      expect(findIntersection([], [1, 2])).toEqual([]);
      expect(findIntersection([1, 2], [])).toEqual([]);
    });
  });

  describe('groupBy', () => {
    test('should group array elements by key', () => {
      const people = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
        { name: 'Charlie', age: 25 }
      ];
      const result = groupBy(people, person => person.age);
      expect(result[25]).toHaveLength(2);
      expect(result[30]).toHaveLength(1);
    });

    test('should handle empty array', () => {
      expect(groupBy([], item => item)).toEqual({});
    });
  });

  describe('sumArray', () => {
    test('should sum array of numbers', () => {
      expect(sumArray([1, 2, 3, 4])).toBe(10);
      expect(sumArray([-1, 2, -3, 4])).toBe(2);
    });

    test('should handle empty array', () => {
      expect(sumArray([])).toBe(0);
    });

    test('should handle single element', () => {
      expect(sumArray([5])).toBe(5);
    });
  });
});
