import React, { useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

const RowComponent = ({
  children,
  rowStyle = {},
  flex = 0,
  backgroundColor = '#ffff',
  width = null,
  height = null,
  alignItems = 'center',
  touchable = false,
  onPress = () => {}
}) => {
  const styles = useMemo(
    () =>
      StyleSheet.create({
        rowStyles: {
          flexDirection: 'row',
          flex: flex,
          backgroundColor: backgroundColor,
          width: width,
          height: height,
          alignItems: alignItems,
          ...rowStyle,
        },
      }),
    [flex, rowStyle, backgroundColor, width, height, alignItems],
  );

  return touchable ? (
    <TouchableOpacity style={styles.rowStyles} onPress={onPress}>
      {children}
    </TouchableOpacity>
  ) : (
    <View style={styles.rowStyles}>{children}</View>
  );
};

export default RowComponent;