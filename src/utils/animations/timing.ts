import { Easing } from 'react-native';

/**
 * Custom easing functions and timing configurations
 */

export const customEasing = {
  /**
   * Smooth ease in and out
   */
  smooth: Easing.bezier(0.25, 0.1, 0.25, 1),

  /**
   * Fast at the beginning, slow at the end
   */
  fastOut: Easing.bezier(0.4, 0, 0.2, 1),

  /**
   * Slow at the beginning, fast at the end
   */
  fastIn: Easing.bezier(0.4, 0, 1, 1),

  /**
   * Elastic effect
   */
  elastic: Easing.bezier(0.68, -0.55, 0.265, 1.55),

  /**
   * Sharp movement
   */
  sharp: Easing.bezier(0.4, 0, 0.6, 1),
};

export const durations = {
  fastest: 100,
  fast: 200,
  normal: 300,
  slow: 500,
  slowest: 1000,
};

export default {
  easing: customEasing,
  durations,
};
