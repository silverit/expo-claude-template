import React from "react";
import { View, Text } from "components/common";
import gs from "gstyles";

const TodayContainer = () => {
  return (
    <View style={[gs.col.center, gs.width.full, gs.height.full]}>
      <Text style={[gs.texts.xl, gs.fonts.semibold]} label="Today Screen" />
    </View>
  );
};

export default TodayContainer;
