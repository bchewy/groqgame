/**
 * Object utility functions for common object operations
 * This module provides various helper functions for object manipulation
 */

/**
 * Creates a deep clone of an object
 * @param inputObject - The object to clone
 * @returns A deep clone of the input object
 */
export function deepCloneObject<T>(inputObject: T): T {
  // Handle null or undefined input
  if (inputObject === null || inputObject === undefined) {
    return inputObject;
  }
  
  // Handle primitive types
  if (typeof inputObject !== 'object') {
    return inputObject;
  }
  
  // Handle arrays
  if (Array.isArray(inputObject)) {
    const clonedArray: any[] = [];
    for (const item of inputObject) {
      clonedArray.push(deepCloneObject(item));
    }
    return clonedArray as T;
  }
  
  // Handle objects
  const clonedObject: any = {};
  for (const key in inputObject) {
    if (inputObject.hasOwnProperty(key)) {
      clonedObject[key] = deepCloneObject(inputObject[key]);
    }
  }
  
  return clonedObject as T;
}

/**
 * Merges two objects deeply
 * @param targetObject - The target object to merge into
 * @param sourceObject - The source object to merge from
 * @returns A new object with merged properties
 */
export function mergeObjects<T extends Record<string, any>>(targetObject: T, sourceObject: Partial<T>): T {
  // Handle null or undefined inputs
  if (targetObject === null || targetObject === undefined) {
    return sourceObject as T;
  }
  
  if (sourceObject === null || sourceObject === undefined) {
    return targetObject;
  }
  
  // Create a deep clone of the target object
  const mergedObject = deepCloneObject(targetObject);
  
  // Merge properties from source object
  for (const key in sourceObject) {
    if (sourceObject.hasOwnProperty(key)) {
      const sourceValue = sourceObject[key];
      const targetValue = mergedObject[key];
      
      // If both values are objects, merge them recursively
      if (typeof sourceValue === 'object' && sourceValue !== null && !Array.isArray(sourceValue) &&
          typeof targetValue === 'object' && targetValue !== null && !Array.isArray(targetValue)) {
        mergedObject[key] = mergeObjects(targetValue, sourceValue);
      } else {
        mergedObject[key] = sourceValue;
      }
    }
  }
  
  return mergedObject;
}

/**
 * Picks specified properties from an object
 * @param inputObject - The object to pick properties from
 * @param propertyNames - Array of property names to pick
 * @returns A new object with only the specified properties
 */
export function pickProperties<T extends Record<string, any>, K extends keyof T>(
  inputObject: T,
  propertyNames: K[]
): Pick<T, K> {
  // Handle null or undefined input
  if (inputObject === null || inputObject === undefined) {
    return {} as Pick<T, K>;
  }
  
  // Initialize result object
  const result: any = {};
  
  // Pick specified properties
  for (const propertyName of propertyNames) {
    if (propertyName in inputObject) {
      result[propertyName] = inputObject[propertyName];
    }
  }
  
  return result as Pick<T, K>;
}

/**
 * Omits specified properties from an object
 * @param inputObject - The object to omit properties from
 * @param propertyNames - Array of property names to omit
 * @returns A new object without the specified properties
 */
export function omitProperties<T extends Record<string, any>, K extends keyof T>(
  inputObject: T,
  propertyNames: K[]
): Omit<T, K> {
  // Handle null or undefined input
  if (inputObject === null || inputObject === undefined) {
    return {} as Omit<T, K>;
  }
  
  // Initialize result object
  const result: any = {};
  
  // Copy all properties except the ones to omit
  for (const key in inputObject) {
    if (inputObject.hasOwnProperty(key) && !propertyNames.includes(key as K)) {
      result[key] = inputObject[key];
    }
  }
  
  return result as Omit<T, K>;
}

/**
 * Checks if an object is empty (has no enumerable properties)
 * @param inputObject - The object to check
 * @returns True if the object is empty, false otherwise
 */
export function isEmptyObject(inputObject: any): boolean {
  // Handle null or undefined input
  if (inputObject === null || inputObject === undefined) {
    return true;
  }
  
  // Handle non-object types
  if (typeof inputObject !== 'object') {
    return false;
  }
  
  // Check if object has any enumerable properties
  for (const key in inputObject) {
    if (inputObject.hasOwnProperty(key)) {
      return false;
    }
  }
  
  return true;
}

/**
 * Gets the size of an object (number of enumerable properties)
 * @param inputObject - The object to get size of
 * @returns The number of enumerable properties in the object
 */
export function getObjectSize(inputObject: any): number {
  // Handle null or undefined input
  if (inputObject === null || inputObject === undefined) {
    return 0;
  }
  
  // Handle non-object types
  if (typeof inputObject !== 'object') {
    return 0;
  }
  
  // Count enumerable properties
  let propertyCount = 0;
  for (const key in inputObject) {
    if (inputObject.hasOwnProperty(key)) {
      propertyCount++;
    }
  }
  
  return propertyCount;
}
