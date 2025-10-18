/**
 * Array utility functions for common array operations
 * This module provides various helper functions for array manipulation
 */

/**
 * Chunks an array into smaller arrays of specified size
 * @param inputArray - The array to chunk
 * @param chunkSize - The size of each chunk
 * @returns An array of arrays, each containing chunkSize elements
 */
export function chunkArray<T>(inputArray: T[], chunkSize: number): T[][] {
  // Validate input parameters
  if (inputArray === null || inputArray === undefined) {
    return [];
  }
  
  if (chunkSize <= 0) {
    throw new Error('Chunk size must be greater than 0');
  }
  
  // Initialize result array
  const result: T[][] = [];
  
  // Process the array in chunks
  for (let i = 0; i < inputArray.length; i += chunkSize) {
    const chunk = inputArray.slice(i, i + chunkSize);
    result.push(chunk);
  }
  
  return result;
}

/**
 * Flattens a nested array to a single level
 * @param inputArray - The array to flatten
 * @returns A new array with all nested arrays flattened
 */
export function flattenArray<T>(inputArray: T[]): T[] {
  // Handle null or undefined input
  if (inputArray === null || inputArray === undefined) {
    return [];
  }
  
  // Initialize result array
  const result: T[] = [];
  
  // Recursively flatten the array
  for (const item of inputArray) {
    if (Array.isArray(item)) {
      const flattenedItem = flattenArray(item);
      result.push(...flattenedItem);
    } else {
      result.push(item);
    }
  }
  
  return result;
}

/**
 * Removes duplicate elements from an array
 * @param inputArray - The array to remove duplicates from
 * @returns A new array with unique elements
 */
export function removeDuplicates<T>(inputArray: T[]): T[] {
  // Handle null or undefined input
  if (inputArray === null || inputArray === undefined) {
    return [];
  }
  
  // Use Set to remove duplicates
  const uniqueSet = new Set(inputArray);
  const uniqueArray = Array.from(uniqueSet);
  
  return uniqueArray;
}

/**
 * Finds the intersection of two arrays
 * @param array1 - The first array
 * @param array2 - The second array
 * @returns A new array containing elements present in both arrays
 */
export function findIntersection<T>(array1: T[], array2: T[]): T[] {
  // Handle null or undefined inputs
  if (array1 === null || array1 === undefined || array2 === null || array2 === undefined) {
    return [];
  }
  
  // Convert second array to Set for efficient lookup
  const set2 = new Set(array2);
  
  // Filter first array to find common elements
  const intersection = array1.filter(item => set2.has(item));
  
  // Remove duplicates from the result
  const uniqueIntersection = removeDuplicates(intersection);
  
  return uniqueIntersection;
}

/**
 * Groups array elements by a key function
 * @param inputArray - The array to group
 * @param keyFunction - Function that returns the key for each element
 * @returns An object with keys as group names and values as arrays of elements
 */
export function groupBy<T, K extends string | number>(inputArray: T[], keyFunction: (item: T) => K): Record<K, T[]> {
  // Handle null or undefined input
  if (inputArray === null || inputArray === undefined) {
    return {} as Record<K, T[]>;
  }
  
  // Initialize result object
  const result: Record<K, T[]> = {} as Record<K, T[]>;
  
  // Group elements by key
  for (const item of inputArray) {
    const key = keyFunction(item);
    
    if (!result[key]) {
      result[key] = [];
    }
    
    result[key].push(item);
  }
  
  return result;
}

/**
 * Calculates the sum of all numbers in an array
 * @param inputArray - The array of numbers to sum
 * @returns The sum of all numbers in the array
 */
export function sumArray(inputArray: number[]): number {
  // Handle null or undefined input
  if (inputArray === null || inputArray === undefined) {
    return 0;
  }
  
  // Initialize sum
  let totalSum = 0;
  
  // Add each number to the sum
  for (const number of inputArray) {
    totalSum += number;
  }
  
  return totalSum;
}
