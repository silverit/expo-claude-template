import React from "react";
import { Text, View } from "react-native";
import { isArray, compact } from "utils/lodash";
import Show from "../Show";
import { match } from "utils/renderPropsComposer";
import gs from "gstyles";
const Comp = ({
  style,
  lineThrough = false,
  containerStyle = null,
  label,
  children,
  icon,
  suffix = undefined,
  ...props
}: any) => {
  const customStyle = isArray(style) ? [...style] : compact([style]);
  return (
    <Show>
      <Show.When isTrue={!!icon || !!suffix}>
        <Show.When isTrue={!!label || !!children}>
          <View style={[gs.row.start, gs.gaps.xss, containerStyle]}>
            {!!icon && icon}
            <Text
              style={[
                gs.texts.default,
                customStyle,
                match({
                  isTrue: lineThrough,
                  value: { textDecorationLine: "line-through" },
                }),
              ]}
              {...props}
            >
              {!!label && label}
              {!!children && children}
            </Text>
            {!!suffix && suffix}
          </View>
        </Show.When>
      </Show.When>
      <Show.Else>
        {!!(label || children) && (
          <Text
            style={[
              gs.texts.default,
              customStyle,
              match({
                isTrue: lineThrough,
                value: { textDecorationLine: "line-through" },
              }),
            ]}
            {...props}
          >
            {!!label && label}
            {!!children && children}
          </Text>
        )}
      </Show.Else>
    </Show>
  );
};
export default Comp;
