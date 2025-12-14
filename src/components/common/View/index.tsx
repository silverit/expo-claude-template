import React from "react";
import { View } from "react-native";
interface VProps {
  children?: any;
  [key: string]: any;
}
const Comp = React.forwardRef(({ children, ...props }: any, ref) => (
  <View {...props} ref={ref}>
    {!!children && children}
  </View>
));
Comp.displayName = "View";
export default Comp;
