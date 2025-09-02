import React, { useMemo } from 'react';
import { TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Fonts, SF, SH, SW, Colors } from '../../utils';

function Buttons(props) {
  const { 
    title = '', 
    onPress = () => {}, 
    buttonStyle = {}, 
    disable = false, 
    buttonTextStyle = {}, 
    icon = null, 
    spacedImages = false,
    linearGradientProps // leave as is if needed elsewhere
  } = props;

  const styles = useMemo(() => StyleSheet.create({
    buttonStyle: {
      backgroundColor: disable ? Colors.gray : Colors.theme_background,
      borderRadius: SW(100),
      height: SH(50),
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      opacity: disable ? 0.6 : 1,
      ...buttonStyle,
    },
    buttonTextStyle: {
      color: Colors.white_text_color,
      fontFamily: Fonts.Metropolis_Medium,
      fontSize: SF(19),
      fontWeight: '600',
      ...buttonTextStyle,
    },
    leftIconWrapper: {
      marginRight: spacedImages ? SW(10) : 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
  }), [disable, spacedImages, buttonStyle, buttonTextStyle]);

  return (
    <TouchableOpacity
      onPress={disable ? null : onPress}
      activeOpacity={0.7}
      style={styles.buttonStyle}
      disabled={disable}
    >
      {icon && (
        <View style={styles.leftIconWrapper}>
          {icon}
        </View>
      )}

      <Text style={styles.buttonTextStyle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export default Buttons;
