import React from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { useFadeAnimation, useScaleAnimation, useSlideAnimation } from './hooks';

/**
 * Reusable animated component wrappers
 */

interface AnimatedComponentProps {
  visible: boolean;
  duration?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * Fade View Component
 * Automatically fades in/out based on visible prop
 *
 * @example
 * <FadeView visible={isVisible} duration={300}>
 *   <Text>Content that fades</Text>
 * </FadeView>
 */
export const FadeView: React.FC<AnimatedComponentProps> = ({
  visible,
  duration = 300,
  style,
  children,
}) => {
  const opacity = useFadeAnimation(visible, duration);

  return <Animated.View style={[style, { opacity }]}>{children}</Animated.View>;
};

/**
 * Scale View Component
 * Scales in when visible becomes true
 *
 * @example
 * <ScaleView visible={isVisible}>
 *   <Button title="Click me" />
 * </ScaleView>
 */
export const ScaleView: React.FC<AnimatedComponentProps> = ({
  visible,
  style,
  children,
}) => {
  const scale = useScaleAnimation(visible);

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );
};

interface SlideViewProps extends AnimatedComponentProps {
  fromValue?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

/**
 * Slide View Component
 * Slides in from specified direction
 *
 * @example
 * <SlideView visible={isVisible} direction="up" fromValue={100}>
 *   <Card>Content</Card>
 * </SlideView>
 */
export const SlideView: React.FC<SlideViewProps> = ({
  visible,
  fromValue = 100,
  direction = 'up',
  style,
  children,
}) => {
  const translateValue = useSlideAnimation(visible, fromValue, direction);

  const transform =
    direction === 'up' || direction === 'down'
      ? [{ translateY: translateValue }]
      : [{ translateX: translateValue }];

  return (
    <Animated.View style={[style, { transform }]}>{children}</Animated.View>
  );
};

/**
 * Fade Scale View Component
 * Combines fade and scale animations
 *
 * @example
 * <FadeScaleView visible={isVisible}>
 *   <Modal>Content</Modal>
 * </FadeScaleView>
 */
export const FadeScaleView: React.FC<AnimatedComponentProps> = ({
  visible,
  duration = 300,
  style,
  children,
}) => {
  const opacity = useFadeAnimation(visible, duration);
  const scale = useScaleAnimation(visible);

  return (
    <Animated.View style={[style, { opacity, transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );
};
