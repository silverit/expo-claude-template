import React from "react";
import { View, Text } from "components/common";
import gs from "gstyles";

const BlocksContainer = () => {
  return (
    <View style={[gs.col.center, gs.width.full, gs.height.full]}>
      <Text style={[gs.texts.xl, gs.fonts.semibold]} label="Blocks Screen" />
    </View>
  );
};

export default BlocksContainer;
