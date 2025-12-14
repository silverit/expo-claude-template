import {
  omitBy,
  isNull,
  isEmpty,
  isNumber,
  isBoolean,
} from "utils/lodash";

/**
 * Generic utility functions for the application
 */
const helper = {
  /**
   * Remove empty, null, undefined values from an object
   * Useful for cleaning API request parameters
   */
  normalizeParams: (object: any) =>
    omitBy(object, (val: any) => {
      return (
        val === "" ||
        val === undefined ||
        isNull(val) ||
        (!isNumber(val) && !isBoolean(val) && isEmpty(val))
      );
    }),

  /**
   * Execute multiple async functions in parallel
   * Throws error with the index of the failed promise
   *
   * @example
   * await helper.callAll(
   *   () => fetchUsers(),
   *   () => fetchPosts(),
   *   () => fetchComments()
   * );
   */
  callAll: async (...promises: (() => Promise<any>)[]) => {
    try {
      const results = await Promise.all(
        promises.map((promise, index) =>
          promise().catch((error) => {
            throw new Error(`Error in promise [${index}]: ${error.message}`);
          })
        )
      );
      return results;
    } catch (error: any) {
      console.error("Error in callAll:", error.message);
      throw error;
    }
  },

  /**
   * Sleep/delay execution for specified milliseconds
   * Useful for adding delays in async flows
   *
   * @example
   * await helper.sleep(1000); // Wait 1 second
   */
  sleep: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  /**
   * Calculate distance between two geographic coordinates using Haversine formula
   * Returns distance in kilometers
   *
   * @param lat1 - Latitude of first point
   * @param lon1 - Longitude of first point
   * @param lat2 - Latitude of second point
   * @param lon2 - Longitude of second point
   * @returns Distance in kilometers
   *
   * @example
   * const distance = helper.calculateDistance(
   *   21.0285, 105.8542, // Hanoi coordinates
   *   10.8231, 106.6297  // Ho Chi Minh coordinates
   * );
   * console.log(`Distance: ${distance.toFixed(2)} km`);
   */
  calculateDistance: (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    // Convert degrees to radians
    const toRadians = (degree: number) => (degree * Math.PI) / 180;

    // Earth's mean radius in kilometers
    const R = 6371;

    // Convert coordinates to radians
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const rLat1 = toRadians(lat1);
    const rLat2 = toRadians(lat2);

    // Haversine formula
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rLat1) *
        Math.cos(rLat2) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    // Calculate distance
    const distance = R * c;

    return distance;
  },
};

export default helper;
