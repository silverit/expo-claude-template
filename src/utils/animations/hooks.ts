import { useRef, useEffect, useMemo } from 'react';
import { Animated } from 'react-native';
import presets from './presets';

/**
 * Custom hooks for common animation patterns
 */

/**
 * Fade animation hook
 * Fades component in/out based on visibility state
 *
 * @param visible - Whether component should be visible
 * @param duration - Animation duration in ms (default: 300)
 * @returns Animated.Value for opacity
 *
 * @example
 * const MyComponent = ({ show }) => {
 *   const opacity = useFadeAnimation(show, 300);
 *   return (
 *     <Animated.View style={{ opacity }}>
 *       <Text>Content</Text>
 *     </Animated.View>
 *   );
 * };
 */
export const useFadeAnimation = (visible: boolean, duration = 300) => {
  const opacity = useRef(new Animated.Value(visible ? 1 : 0)).current;

  useEffect(() => {
    if (visible) {
      presets.fadeIn(opacity, duration).start();
    } else {
      presets.fadeOut(opacity, duration).start();
    }
  }, [visible, duration, opacity]);

  return opacity;
};

/**
 * Scale animation hook
 * Scales component in when triggered
 *
 * @param trigger - Boolean to trigger animation
 * @returns Animated.Value for scale transform
 *
 * @example
 * const MyComponent = ({ show }) => {
 *   const scale = useScaleAnimation(show);
 *   return (
 *     <Animated.View style={{ transform: [{ scale }] }}>
 *       <Text>Content</Text>
 *     </Animated.View>
 *   );
 * };
 */
export const useScaleAnimation = (trigger: boolean) => {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (trigger) {
      presets.scaleIn(scale).start();
    }
  }, [trigger, scale]);

  return scale;
};

/**
 * Slide animation hook
 * Slides component from specified position
 *
 * @param visible - Whether component should be visible
 * @param fromValue - Starting position (default: 100)
 * @param direction - Slide direction: 'up' | 'down' | 'left' | 'right' (default: 'up')
 * @returns Animated.Value for translate transform
 *
 * @example
 * const MyComponent = ({ show }) => {
 *   const translateY = useSlideAnimation(show, 100, 'up');
 *   return (
 *     <Animated.View style={{ transform: [{ translateY }] }}>
 *       <Text>Content</Text>
 *     </Animated.View>
 *   );
 * };
 */
export const useSlideAnimation = (
  visible: boolean,
  fromValue = 100,
  direction: 'up' | 'down' | 'left' | 'right' = 'up'
) => {
  const translateValue = useRef(new Animated.Value(fromValue)).current;

  useEffect(() => {
    if (visible) {
      presets.slideInUp(translateValue).start();
    } else {
      Animated.timing(translateValue, {
        toValue: fromValue,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, fromValue, translateValue]);

  return translateValue;
};

/**
 * Bounce animation hook
 * Bounces component when triggered
 *
 * @param trigger - Boolean to trigger animation
 * @returns Animated.Value for scale transform
 *
 * @example
 * const MyComponent = () => {
 *   const [bounce, setBounce] = useState(false);
 *   const scale = useBounceAnimation(bounce);
 *
 *   return (
 *     <Animated.View style={{ transform: [{ scale }] }}>
 *       <TouchableOpacity onPress={() => setBounce(true)}>
 *         <Text>Tap me!</Text>
 *       </TouchableOpacity>
 *     </Animated.View>
 *   );
 * };
 */
export const useBounceAnimation = (trigger: boolean) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (trigger) {
      presets.bounce(scale).start();
    }
  }, [trigger, scale]);

  return scale;
};

/**
 * Rotation animation hook
 * Rotates component continuously or once
 *
 * @param shouldRotate - Whether to start rotation
 * @param continuous - Whether rotation should loop (default: false)
 * @param duration - Duration of one rotation in ms (default: 1000)
 * @returns Interpolated rotation value
 *
 * @example
 * const MyComponent = ({ isLoading }) => {
 *   const rotation = useRotationAnimation(isLoading, true, 1000);
 *   return (
 *     <Animated.View style={{ transform: [{ rotate: rotation }] }}>
 *       <ActivityIndicator />
 *     </Animated.View>
 *   );
 * };
 */
export const useRotationAnimation = (
  shouldRotate: boolean,
  continuous = false,
  duration = 1000
) => {
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (shouldRotate) {
      const animation = presets.rotate360(rotateValue, duration);

      if (continuous) {
        Animated.loop(animation).start();
      } else {
        animation.start();
      }
    } else {
      rotateValue.setValue(0);
    }
  }, [shouldRotate, continuous, duration, rotateValue]);

  const rotation = useMemo(
    () =>
      rotateValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
      }),
    [rotateValue]
  );

  return rotation;
};

/**
 * Pulse animation hook
 * Pulses component scale continuously
 *
 * @param shouldPulse - Whether to start pulsing
 * @param duration - Duration of one pulse cycle in ms (default: 1000)
 * @returns Animated.Value for scale transform
 *
 * @example
 * const MyComponent = ({ active }) => {
 *   const scale = usePulseAnimation(active, 1000);
 *   return (
 *     <Animated.View style={{ transform: [{ scale }] }}>
 *       <Badge />
 *     </Animated.View>
 *   );
 * };
 */
export const usePulseAnimation = (shouldPulse: boolean, duration = 1000) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (shouldPulse) {
      presets.pulse(scale, duration).start();
    } else {
      scale.setValue(1);
    }
  }, [shouldPulse, duration, scale]);

  return scale;
};

/**
 * Shake animation hook
 * Shakes component horizontally when triggered
 *
 * @param trigger - Boolean to trigger shake
 * @returns Animated.Value for translateX transform
 *
 * @example
 * const MyComponent = ({ hasError }) => {
 *   const translateX = useShakeAnimation(hasError);
 *   return (
 *     <Animated.View style={{ transform: [{ translateX }] }}>
 *       <TextInput />
 *     </Animated.View>
 *   );
 * };
 */
export const useShakeAnimation = (trigger: boolean) => {
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (trigger) {
      presets.shake(translateX).start(() => {
        translateX.setValue(0);
      });
    }
  }, [trigger, translateX]);

  return translateX;
};
