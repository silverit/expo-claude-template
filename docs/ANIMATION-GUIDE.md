# Animation Guide

> Comprehensive guide to creating smooth, performant animations in React Native

---

## Table of Contents

1. [Introduction](#introduction)
2. [Animation Presets](#animation-presets)
3. [Animation Hooks](#animation-hooks)
4. [Animated Components](#animated-components)
5. [Custom Animations](#custom-animations)
6. [Performance Best Practices](#performance-best-practices)
7. [Common Patterns](#common-patterns)
8. [Troubleshooting](#troubleshooting)

---

## Introduction

### Why Animate?

Animations improve user experience by:
- ✅ Providing visual feedback
- ✅ Guiding user attention
- ✅ Creating smooth transitions
- ✅ Making the app feel responsive and alive
- ✅ Communicating state changes

### React Native Animated

This template uses React Native's built-in `Animated` API for high-performance, native animations.

**Key advantages:**
- 🚀 Runs on native thread (60fps)
- 📦 No additional dependencies
- 🎯 Precise control over animations
- 🔧 Composable and reusable
- ⚡ Optimized for performance

### Getting Started

```typescript
import { Animated } from 'react-native';
import { presets } from 'utils/animations';
import { useFadeAnimation } from 'utils/animations/hooks';
import { FadeView } from 'utils/animations/components';
```

---

## Animation Presets

Pre-configured animations ready to use. Located in `utils/animations/presets.ts`.

### Fade Animations

**fadeIn** - Fade from transparent to opaque
```typescript
import { useRef } from 'react';
import { Animated } from 'react-native';
import { presets } from 'utils/animations';

const MyComponent = () => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    presets.fadeIn(opacity, 300).start();
  }, []);

  return (
    <Animated.View style={{ opacity }}>
      <Text>Fading in!</Text>
    </Animated.View>
  );
};
```

**fadeOut** - Fade from opaque to transparent
```typescript
presets.fadeOut(opacity, 300).start(() => {
  console.log('Fade out complete');
});
```

### Scale Animations

**scaleIn** - Scale from 0 to 1 with spring physics
```typescript
const scale = useRef(new Animated.Value(0)).current;

presets.scaleIn(scale, 300).start();

<Animated.View style={{ transform: [{ scale }] }}>
  <Text>Scaling in!</Text>
</Animated.View>
```

**scaleOut** - Scale from 1 to 0
```typescript
presets.scaleOut(scale, 300).start();
```

### Slide Animations

**slideInUp** - Slide from bottom
```typescript
const translateY = useRef(new Animated.Value(100)).current;

presets.slideInUp(translateY, 300).start();

<Animated.View style={{ transform: [{ translateY }] }}>
  <Text>Sliding up!</Text>
</Animated.View>
```

**slideInDown** - Slide from top
```typescript
const translateY = useRef(new Animated.Value(-100)).current;
presets.slideInDown(translateY, 300).start();
```

**slideInLeft** - Slide from right
```typescript
const translateX = useRef(new Animated.Value(100)).current;
presets.slideInLeft(translateX, 300).start();
```

**slideInRight** - Slide from left
```typescript
const translateX = useRef(new Animated.Value(-100)).current;
presets.slideInRight(translateX, 300).start();
```

### Bounce Animation

**bounce** - Bouncing effect with overshoot
```typescript
const scale = useRef(new Animated.Value(0)).current;

presets.bounce(scale).start();

<Animated.View style={{ transform: [{ scale }] }}>
  <Icon name="check" size={24} />
</Animated.View>
```

### Pulse Animation

**pulse** - Continuous scaling pulse
```typescript
const scale = useRef(new Animated.Value(1)).current;

useEffect(() => {
  presets.pulse(scale).start();
}, []);

<Animated.View style={{ transform: [{ scale }] }}>
  <View style={[styles.dot, { backgroundColor: 'red' }]} />
</Animated.View>
```

### Shake Animation

**shake** - Horizontal shake for errors
```typescript
const translateX = useRef(new Animated.Value(0)).current;

const shakeInput = () => {
  presets.shake(translateX).start();
};

<Animated.View style={{ transform: [{ translateX }] }}>
  <TextInput onSubmit={handleSubmit} />
</Animated.View>

{/* Trigger on error */}
{error && shakeInput()}
```

### Rotate Animation

**rotate** - Continuous 360° rotation
```typescript
const rotation = useRef(new Animated.Value(0)).current;

useEffect(() => {
  presets.rotate(rotation).start();
}, []);

const spin = rotation.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});

<Animated.View style={{ transform: [{ rotate: spin }] }}>
  <ActivityIndicator />
</Animated.View>
```

---

## Animation Hooks

Custom hooks for common animation patterns. Located in `utils/animations/hooks.ts`.

### useFadeAnimation

Toggle visibility with fade effect.

```typescript
import { useFadeAnimation } from 'utils/animations/hooks';

const MyComponent = ({ visible }: { visible: boolean }) => {
  const opacity = useFadeAnimation(visible, 300);

  return (
    <Animated.View style={{ opacity }}>
      <Text>Content fades in/out based on visible prop</Text>
    </Animated.View>
  );
};

// Usage
const [show, $show] = useState(false);

<MyComponent visible={show} />
<Button onPress={() => $show(!show)}>Toggle</Button>
```

**Parameters:**
- `visible` (boolean) - Whether element should be visible
- `duration` (number, optional) - Animation duration in ms (default: 300)

**Returns:** Animated.Value for opacity

### useScaleAnimation

Toggle scale with spring physics.

```typescript
import { useScaleAnimation } from 'utils/animations/hooks';

const LikeButton = ({ liked }: { liked: boolean }) => {
  const scale = useScaleAnimation(liked, 300);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Icon name={liked ? "heart" : "heart-outline"} color="red" />
    </Animated.View>
  );
};
```

**Parameters:**
- `trigger` (boolean) - Trigger to animate
- `duration` (number, optional) - Duration in ms (default: 300)

**Returns:** Animated.Value for scale (animates between 0 and 1)

### useSlideAnimation

Slide element in/out from specified direction.

```typescript
import { useSlideAnimation } from 'utils/animations/hooks';

const Notification = ({ visible }: { visible: boolean }) => {
  const translateY = useSlideAnimation(visible, 300, 'up');

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
      <Text>Notification message</Text>
    </Animated.View>
  );
};
```

**Parameters:**
- `visible` (boolean) - Whether element should be visible
- `duration` (number, optional) - Duration in ms (default: 300)
- `direction` ('up' | 'down' | 'left' | 'right', optional) - Slide direction (default: 'up')

**Returns:** Animated.Value for translateX or translateY

### useBounceAnimation

Trigger bounce effect.

```typescript
import { useBounceAnimation } from 'utils/animations/hooks';

const SuccessIcon = ({ show }: { show: boolean }) => {
  const scale = useBounceAnimation(show);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Icon name="check-circle" color="green" size={48} />
    </Animated.View>
  );
};
```

**Parameters:**
- `trigger` (boolean) - Trigger to bounce

**Returns:** Animated.Value for scale

### usePulseAnimation

Continuous pulsing effect.

```typescript
import { usePulseAnimation } from 'utils/animations/hooks';

const LiveIndicator = ({ active }: { active: boolean }) => {
  const scale = usePulseAnimation(active);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <View style={styles.dot} />
    </Animated.View>
  );
};
```

**Parameters:**
- `active` (boolean) - Whether pulse should be active

**Returns:** Animated.Value for scale

### useShakeAnimation

Trigger shake effect (useful for errors).

```typescript
import { useShakeAnimation } from 'utils/animations/hooks';

const FormInput = ({ error }: { error?: string }) => {
  const translateX = useShakeAnimation(!!error);

  return (
    <Animated.View style={{ transform: [{ translateX }] }}>
      <TextInput />
      {error && <Text style={styles.error}>{error}</Text>}
    </Animated.View>
  );
};
```

**Parameters:**
- `trigger` (boolean) - Trigger to shake

**Returns:** Animated.Value for translateX

### useRotateAnimation

Continuous rotation animation.

```typescript
import { useRotateAnimation } from 'utils/animations/hooks';

const LoadingSpinner = ({ loading }: { loading: boolean }) => {
  const rotation = useRotateAnimation(loading);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={{ transform: [{ rotate: spin }] }}>
      <Icon name="loading" size={24} />
    </Animated.View>
  );
};
```

**Parameters:**
- `rotating` (boolean) - Whether rotation should be active

**Returns:** Animated.Value (0 to 1, needs interpolation to degrees)

### useSpringAnimation

Spring physics animation.

```typescript
import { useSpringAnimation } from 'utils/animations/hooks';

const ModalSheet = ({ visible }: { visible: boolean }) => {
  const translateY = useSpringAnimation(visible, 40, 8);

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
      <View style={styles.sheet}>
        {/* Sheet content */}
      </View>
    </Animated.View>
  );
};
```

**Parameters:**
- `trigger` (boolean) - Trigger to animate
- `tension` (number, optional) - Spring tension (default: 40)
- `friction` (number, optional) - Spring friction (default: 8)

**Returns:** Animated.Value for scale

---

## Animated Components

Pre-built components with built-in animations. Located in `utils/animations/components.tsx`.

### FadeView

Fade in/out wrapper component.

```typescript
import { FadeView } from 'utils/animations/components';

const MyScreen = () => {
  const [show, $show] = useState(false);

  return (
    <>
      <FadeView visible={show} duration={300}>
        <View style={styles.content}>
          <Text>This content fades in/out</Text>
        </View>
      </FadeView>

      <Button onPress={() => $show(!show)}>Toggle</Button>
    </>
  );
};
```

**Props:**
- `visible` (boolean, required) - Whether content should be visible
- `duration` (number, optional) - Duration in ms (default: 300)
- `style` (StyleProp<ViewStyle>, optional) - Additional styles
- `children` (ReactNode, required) - Content to animate

### ScaleView

Scale in/out wrapper component.

```typescript
import { ScaleView } from 'utils/animations/components';

const LikeButton = ({ liked }: { liked: boolean }) => {
  return (
    <ScaleView visible={liked} duration={300}>
      <Icon name="heart" color="red" size={32} />
    </ScaleView>
  );
};
```

**Props:**
- `visible` (boolean, required) - Whether content should be scaled in
- `duration` (number, optional) - Duration in ms
- `style` (StyleProp<ViewStyle>, optional) - Additional styles
- `children` (ReactNode, required) - Content to animate

### SlideView

Slide in/out wrapper component.

```typescript
import { SlideView } from 'utils/animations/components';

const Notification = ({ show, message }: Props) => {
  return (
    <SlideView visible={show} duration={300} direction="down">
      <View style={styles.notification}>
        <Text>{message}</Text>
      </View>
    </SlideView>
  );
};
```

**Props:**
- `visible` (boolean, required) - Whether content should be visible
- `duration` (number, optional) - Duration in ms
- `direction` ('up' | 'down' | 'left' | 'right', optional) - Slide direction
- `style` (StyleProp<ViewStyle>, optional) - Additional styles
- `children` (ReactNode, required) - Content to animate

### FadeScaleView

Combined fade + scale animation.

```typescript
import { FadeScaleView } from 'utils/animations/components';

const Modal = ({ visible, children }: Props) => {
  return (
    <FadeScaleView visible={visible} duration={300}>
      <View style={styles.modal}>
        {children}
      </View>
    </FadeScaleView>
  );
};
```

**Props:**
- `visible` (boolean, required) - Whether content should be visible
- `duration` (number, optional) - Duration in ms
- `style` (StyleProp<ViewStyle>, optional) - Additional styles
- `children` (ReactNode, required) - Content to animate

---

## Custom Animations

### Creating Custom Animations

**Basic pattern:**
```typescript
import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

const MyCustomAnimation = () => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true, // IMPORTANT: Always use native driver when possible
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: animatedValue }}>
      <Text>Animated content</Text>
    </Animated.View>
  );
};
```

### Parallel Animations

Run multiple animations simultaneously:

```typescript
const opacity = useRef(new Animated.Value(0)).current;
const scale = useRef(new Animated.Value(0)).current;

const animateIn = () => {
  Animated.parallel([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }),
    Animated.spring(scale, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }),
  ]).start();
};

<Animated.View style={{ opacity, transform: [{ scale }] }}>
  <Text>Fades and scales together</Text>
</Animated.View>
```

### Sequential Animations

Run animations one after another:

```typescript
const animateSequence = () => {
  Animated.sequence([
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }),
    Animated.delay(500), // Wait 500ms
    Animated.timing(translateY, {
      toValue: 100,
      duration: 400,
      useNativeDriver: true,
    }),
  ]).start();
};
```

### Stagger Animations

Animate list items with a delay:

```typescript
const ListWithStagger = ({ items }: { items: any[] }) => {
  const animations = useRef(
    items.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const anims = animations.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 300,
        delay: index * 100, // Stagger by 100ms
        useNativeDriver: true,
      })
    );

    Animated.stagger(100, anims).start();
  }, []);

  return (
    <>
      {items.map((item, index) => (
        <Animated.View
          key={item.id}
          style={{
            opacity: animations[index],
            transform: [{
              translateY: animations[index].interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            }],
          }}
        >
          <ItemCard item={item} />
        </Animated.View>
      ))}
    </>
  );
};
```

### Interpolation

Map animated value to different ranges:

```typescript
const animatedValue = useRef(new Animated.Value(0)).current;

const backgroundColor = animatedValue.interpolate({
  inputRange: [0, 1],
  outputRange: ['rgb(255, 0, 0)', 'rgb(0, 255, 0)'],
});

const rotation = animatedValue.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});

<Animated.View style={{
  backgroundColor,
  transform: [{ rotate: rotation }],
}}>
  <Text>Color changes and rotates</Text>
</Animated.View>
```

---

## Performance Best Practices

### 1. Always Use Native Driver

**Why:** Animations run on native thread (60fps), not JS thread.

```typescript
// ✅ GOOD - Uses native driver
Animated.timing(value, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true, // GPU-accelerated
}).start();

// ❌ BAD - Runs on JS thread (laggy)
Animated.timing(value, {
  toValue: 1,
  duration: 300,
  useNativeDriver: false,
}).start();
```

**Note:** Native driver only supports:
- ✅ `opacity`
- ✅ `transform` (translateX, translateY, scale, rotate)
- ❌ `width`, `height`, `padding`, `margin` (layout properties)

### 2. Animate Transform & Opacity Only

**Why:** Transform and opacity are GPU-accelerated and don't trigger layout.

```typescript
// ✅ GOOD - GPU accelerated
<Animated.View style={{
  opacity: animatedOpacity,
  transform: [
    { translateX: animatedX },
    { scale: animatedScale },
  ],
}}>

// ❌ BAD - Triggers layout, slow
<Animated.View style={{
  width: animatedWidth,      // Layout property
  height: animatedHeight,    // Layout property
}}>
```

### 3. Avoid Re-Creating Animated Values

**Why:** Creating Animated.Value in render causes re-renders.

```typescript
// ✅ GOOD - Created once
const opacity = useRef(new Animated.Value(0)).current;

// ❌ BAD - Created every render
const opacity = new Animated.Value(0);
```

### 4. Clean Up Animations

**Why:** Prevent memory leaks and unexpected behavior.

```typescript
useEffect(() => {
  const animation = Animated.timing(opacity, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  });

  animation.start();

  // Clean up
  return () => {
    animation.stop();
  };
}, []);
```

### 5. Use Spring for Natural Motion

**Why:** Spring physics feel more natural than linear timing.

```typescript
// ✅ GOOD - Natural spring
Animated.spring(scale, {
  toValue: 1,
  friction: 8,
  tension: 40,
  useNativeDriver: true,
}).start();

// ⚠️ OK - But feels mechanical
Animated.timing(scale, {
  toValue: 1,
  duration: 300,
  easing: Easing.ease,
  useNativeDriver: true,
}).start();
```

### 6. Optimize List Animations

**Why:** Animating hundreds of items can lag.

```typescript
// ✅ GOOD - Animate only visible items
<FlatList
  data={items}
  renderItem={({ item, index }) => (
    // Only animate first 10 items
    index < 10 ? (
      <FadeView visible={true}>
        <ItemCard item={item} />
      </FadeView>
    ) : (
      <ItemCard item={item} />
    )
  )}
/>
```

---

## Common Patterns

### Modal Entrance

```typescript
const ModalWithAnimation = ({ visible, children, onClose }: Props) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.8,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <View style={styles.modalOverlay}>
      <Animated.View style={{ opacity, transform: [{ scale }] }}>
        <View style={styles.modalContent}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
};
```

### Button Press Effect

```typescript
const AnimatedButton = ({ onPress, children }: Props) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        {children}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};
```

### Loading Skeleton

```typescript
const SkeletonLoader = () => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={{ opacity }}>
      <View style={styles.skeleton} />
    </Animated.View>
  );
};
```

### Pull to Refresh

```typescript
const PullToRefresh = ({ onRefresh }: Props) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const rotation = useRef(new Animated.Value(0)).current;

  const handleRefresh = async () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 60,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.timing(rotation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ),
    ]).start();

    await onRefresh();

    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      rotation.setValue(0);
    });
  };

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
      <Animated.View style={{ transform: [{ rotate: spin }] }}>
        <Icon name="refresh" />
      </Animated.View>
    </Animated.View>
  );
};
```

---

## Troubleshooting

### Animation Not Running

**Problem:** Animation doesn't start or looks frozen.

**Solutions:**
1. Check `useNativeDriver: true` is set
2. Ensure Animated.Value is created with useRef
3. Verify animation is started with `.start()`
4. Check if animation value is actually changing

```typescript
// Debug animation value
opacity.addListener((value) => {
  console.log('Opacity:', value.value);
});
```

### Laggy Animations

**Problem:** Animation is choppy or slow.

**Solutions:**
1. Use `useNativeDriver: true`
2. Animate only transform and opacity
3. Avoid animating layout properties
4. Reduce number of concurrent animations
5. Use `setNativeProps` for non-animated updates

### Animation Jumps or Glitches

**Problem:** Animation starts/ends abruptly.

**Solutions:**
1. Set correct initial value
2. Use spring instead of timing for natural feel
3. Avoid conflicting animations on same value
4. Clean up animations in useEffect

```typescript
useEffect(() => {
  const anim = Animated.timing(value, {
    toValue: 1,
    duration: 300,
    useNativeDriver: true,
  });

  anim.start();

  return () => anim.stop(); // Important!
}, []);
```

### Memory Leaks

**Problem:** App becomes slow after many animations.

**Solutions:**
1. Always clean up animations in useEffect
2. Remove listeners when component unmounts
3. Stop loops when component unmounts

```typescript
useEffect(() => {
  const listenerId = value.addListener((v) => {
    console.log(v.value);
  });

  return () => {
    value.removeListener(listenerId);
  };
}, []);
```

---

## Summary

### Quick Tips

- ✅ Always use `useNativeDriver: true`
- ✅ Animate only `transform` and `opacity`
- ✅ Use `spring` for natural motion
- ✅ Clean up animations in useEffect
- ✅ Use animation hooks for common patterns
- ✅ Test on real devices, not just simulator
- ✅ Keep animations under 500ms for best UX

### When to Use What

**Simple fade/scale:** Use `FadeView` or `ScaleView` components

**Custom logic:** Use animation hooks (`useFadeAnimation`, etc.)

**Complex animations:** Create custom with `Animated.parallel/sequence`

**List animations:** Use `Animated.stagger` with delays

**Interactive gestures:** Combine with React Native Gesture Handler

---

**Happy animating!** 🎉
