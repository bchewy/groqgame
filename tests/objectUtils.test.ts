import { deepCloneObject, mergeObjects, pickProperties, omitProperties, isEmptyObject, getObjectSize } from '../src/objectUtils';

describe('Object Utils', () => {
  describe('deepCloneObject', () => {
    test('should deep clone objects', () => {
      const original = { a: 1, b: { c: 2 } };
      const cloned = deepCloneObject(original);
      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
      expect(cloned.b).not.toBe(original.b);
    });

    test('should handle arrays', () => {
      const original = [1, [2, 3], { a: 4 }];
      const cloned = deepCloneObject(original);
      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
    });

    test('should handle primitive values', () => {
      expect(deepCloneObject(42)).toBe(42);
      expect(deepCloneObject('hello')).toBe('hello');
      expect(deepCloneObject(null)).toBe(null);
    });
  });

  describe('mergeObjects', () => {
    test('should merge objects deeply', () => {
      const target = { a: 1, b: { c: 2 } };
      const source = { b: { d: 3 }, e: 4 };
      const result = mergeObjects(target, source);
      expect(result).toEqual({ a: 1, b: { c: 2, d: 3 }, e: 4 });
    });

    test('should handle empty objects', () => {
      expect(mergeObjects({}, { a: 1 })).toEqual({ a: 1 });
      expect(mergeObjects({ a: 1 }, {})).toEqual({ a: 1 });
    });
  });

  describe('pickProperties', () => {
    test('should pick specified properties', () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = pickProperties(obj, ['a', 'c']);
      expect(result).toEqual({ a: 1, c: 3 });
    });

    test('should handle empty property list', () => {
      const obj = { a: 1, b: 2 };
      const result = pickProperties(obj, []);
      expect(result).toEqual({});
    });
  });

  describe('omitProperties', () => {
    test('should omit specified properties', () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = omitProperties(obj, ['b']);
      expect(result).toEqual({ a: 1, c: 3 });
    });

    test('should handle empty property list', () => {
      const obj = { a: 1, b: 2 };
      const result = omitProperties(obj, []);
      expect(result).toEqual({ a: 1, b: 2 });
    });
  });

  describe('isEmptyObject', () => {
    test('should identify empty objects', () => {
      expect(isEmptyObject({})).toBe(true);
      expect(isEmptyObject(null)).toBe(true);
      expect(isEmptyObject(undefined)).toBe(true);
    });

    test('should identify non-empty objects', () => {
      expect(isEmptyObject({ a: 1 })).toBe(false);
      expect(isEmptyObject([])).toBe(true); // Empty array is considered empty
    });
  });

  describe('getObjectSize', () => {
    test('should count object properties', () => {
      expect(getObjectSize({ a: 1, b: 2, c: 3 })).toBe(3);
      expect(getObjectSize({})).toBe(0);
    });

    test('should handle null/undefined', () => {
      expect(getObjectSize(null)).toBe(0);
      expect(getObjectSize(undefined)).toBe(0);
    });
  });
});
