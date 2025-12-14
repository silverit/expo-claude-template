import React, { useEffect } from "react";
import { View, Text } from "components/common";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import gs from "gstyles";

import { map } from "utils/lodash";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { height, width } from "utils/constant";
const TEXTS = [{ label: "Cân" }, { label: "Hạt" }, { label: "Điều" }];

interface TypeAnimatedTextProps {
  label: string;
  delay: number;
}

const AnimatedText = ({ label, delay }: TypeAnimatedTextProps) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    // Smooth fade in
    opacity.value = withDelay(delay, withTiming(1, { duration: 600 }));

    // Spring animation cho smooth bounce effect
    translateY.value = withDelay(
      delay,
      withSpring(0, {
        damping: 15,
        stiffness: 200,
        mass: 1,
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[animatedStyle]}>
      <Text
        style={[
          gs.margins.t_sm,
          gs.texts.lg,
          gs.fonts.semibold,
          gs.paddings.x_xs,
          gs.colors.primary,
        ]}
        label={label}
      />
    </Animated.View>
  );
};

const Comp = () => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        gs.col.start,
        gs.width.full,
        gs.height.full,
        gs.bgColors.white,
        gs.positions.relative,
        { alignItems: "center" },
      ]}
    >
      <View
        style={[
          gs.col.center,
          gs.width.full,
          // gs.sizes.rect(161, 70 / 161),
          {
            marginTop: height * 0.3,
            // backgroundColor: "red",
          },
        ]}
      >
        {gs.icons({
          name: "logo",
          ...gs.sizes.rect(0.4726 * width, 725 / 587),
        })}
        <View style={[gs.row.start, gs.margins.t_lg, gs.gaps.xs]}>
          {map(TEXTS, (text: any, index: number) => (
            <AnimatedText
              key={`text_animated_${index}`}
              label={text.label}
              delay={index * 500} // 500ms delay giữa các text
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default Comp;
