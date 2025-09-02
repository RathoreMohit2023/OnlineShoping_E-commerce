import React, {PureComponent} from "react";
import {
  SafeAreaView,
  StyleSheet,
  Dimensions,
  View,
  Animated,
  Text,
} from "react-native";
import * as shape from "d3-shape";
import Svg, {Path} from "react-native-svg";
import StaticTabbar from "./StaticTabbar";

const AnimatedSvg = Animated.createAnimatedComponent(Svg);
const {width} = Dimensions.get("window");
const height = 65;

const getPath = (tabWidth, width, totalTab) => {
  const tab = shape
    .line()
    .x((d) => d.x)
    .y((d) => d.y)
    .curve(shape.curveBasis)([
      {x: width + tabWidth / 2 - 100, y: 0},
      {x: width + tabWidth / 2 - 100, y: 0},
      {x: width + tabWidth / 2 - 40, y: -6},
      {x: width + tabWidth / 2 - 35, y: height - 14},
      {x: width + tabWidth / 2 + 35, y: height - 14},
      {x: width + tabWidth / 2 + 40, y: -6},
      {x: width + tabWidth / 2 + 100, y: 0},
      {x: width + tabWidth / 2 + 100, y: 0},
    ]);

  return `${tab}`;
};

export default class Tabbar extends PureComponent {
  value = new Animated.Value(0);

  render() {
    const {
      tabs = [],
      containerTopRightRadius = 0,
      containerTopLeftRadius = 0,
      containerBottomLeftRadius = 0,
      containerBottomRightRadius = 0,
      containerBottomSpace = 0,
      containerWidth,
      tabBarBackground = "transparent",
      tabBarContainerBackground = "#fff",
      ...restProps
    } = this.props;

    const customWidth = containerWidth || width;
    const {value} = this;
    const translateX = value.interpolate({
      inputRange: [0, customWidth],
      outputRange: [-customWidth, 0],
    });

    const tabWidth = tabs.length > 0 ? customWidth / tabs.length : 0;

    const d =
      typeof tabWidth === "number" && tabs.length > 0
        ? getPath(tabWidth, customWidth, tabs.length)
        : null;

    if (tabs.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text>Please add tab data</Text>
        </View>
      );
    }

    return (
      <View
        style={{
          backgroundColor: tabBarContainerBackground,
          position: "absolute",
          bottom: containerBottomSpace,
          alignSelf: "center",
          borderTopRightRadius: containerTopRightRadius,
          borderTopLeftRadius: containerTopLeftRadius,
          borderBottomLeftRadius: containerBottomLeftRadius,
          borderBottomRightRadius: containerBottomRightRadius,
          zIndex: 1,
        }}
      >
        <View
          style={{
            height,
            width: customWidth,
            backgroundColor: tabBarContainerBackground,
            alignSelf: "center",
            borderTopRightRadius: containerTopRightRadius,
            borderTopLeftRadius: containerTopLeftRadius,
            borderBottomLeftRadius: containerBottomLeftRadius,
            borderBottomRightRadius: containerBottomRightRadius,
          }}
        >
          <AnimatedSvg
            width={customWidth * 2}
            height={height}
            style={{
              transform: [{translateX}],
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {d && <Path fill={tabBarBackground} d={d} />}
          </AnimatedSvg>
          <View style={StyleSheet.absoluteFill}>
            <StaticTabbar
              {...restProps}
              tabs={tabs}
              value={value}
              containerWidth={customWidth}
            />
          </View>
        </View>
        <SafeAreaView
          style={{
            alignSelf: "center",
            borderBottomLeftRadius: containerBottomLeftRadius,
            borderBottomRightRadius: containerBottomRightRadius,
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
