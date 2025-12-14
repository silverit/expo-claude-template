import { Animated, Easing } from 'react-native';

/**
 * Pre-configured animation presets
 * All animations use native driver for better performance
 */
export const presets = {
  // ============================================
  // FADE ANIMATIONS
  // ============================================

  fadeIn: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 1,
      duration,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  fadeOut: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  // ============================================
  // SCALE ANIMATIONS
  // ============================================

  scaleIn: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.spring(animatedValue, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    });
  },

  scaleOut: (animatedValue: Animated.Value, duration = 200) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.ease,
      useNativeDriver: true,
    });
  },

  // ============================================
  // SLIDE ANIMATIONS
  // ============================================

  slideInUp: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
  },

  slideInDown: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
  },

  slideInLeft: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
  },

  slideInRight: (animatedValue: Animated.Value, duration = 300) => {
    return Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
  },

  // ============================================
  // BOUNCE ANIMATION
  // ============================================

  bounce: (animatedValue: Animated.Value) => {
    return Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1.2,
        duration: 150,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.spring(animatedValue, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]);
  },

  // ============================================
  // PULSE ANIMATION
  // ============================================

  pulse: (animatedValue: Animated.Value, duration = 1000) => {
    return Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.1,
          duration: duration / 2,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: duration / 2,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );
  },

  // ============================================
  // SHAKE ANIMATION
  // ============================================

  shake: (animatedValue: Animated.Value) => {
    return Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]);
  },

  // ============================================
  // ROTATE ANIMATION
  // ============================================

  rotate360: (animatedValue: Animated.Value, duration = 1000) => {
    return Animated.timing(animatedValue, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    });
  },
};

export default presets;
