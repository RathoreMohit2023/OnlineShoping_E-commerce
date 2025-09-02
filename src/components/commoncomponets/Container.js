import React, { useMemo } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Colors from '../../utils/colors'; // Adjust the import path as necessary

const ContainerComponent = ({
  children,
  backgroundColor,
  fullScreen,
  status_Bar,
  statusBarBackgroundColor,
  statusBarPropStyle,
  containerPropStyle,
}) => {

  const styles = useMemo(
    () =>
      StyleSheet.create({
        statusBarStyle: {
          flex: 0,
          backgroundColor: status_Bar ? Colors.white_text_color : 'transparent',
        },
        containerStyle: {
          flex: 1,
          backgroundColor: backgroundColor ?? Colors.ghost_white_color,
        },
      }),
    [backgroundColor, status_Bar, Colors]
  );

  if (fullScreen) {
    return (
      <View style={[styles.containerStyle, containerPropStyle]}>
        {children}
      </View>
    );
  }

  return (
    <View style={[styles.containerStyle, containerPropStyle]}>
      <SafeAreaView
        style={[
          styles.statusBarStyle,
          statusBarPropStyle,
          { backgroundColor: statusBarBackgroundColor },
        ]}
      />
      <SafeAreaView style={[styles.containerStyle, containerPropStyle]}>
        {children}
      </SafeAreaView>
    </View>
  );
};

ContainerComponent.defaultProps = {
  backgroundColor: 'white',
  fullScreen: false,
  status_Bar: false,
  statusBarBackgroundColor: 'white',
  statusBarPropStyle: {},
  containerPropStyle: {},
};

export default ContainerComponent;
