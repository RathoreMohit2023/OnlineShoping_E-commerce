import React, { useMemo } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { SF, SH, SW, Fonts } from '../../utils';
import { useTheme } from '@react-navigation/native';

function Input({
  title = '',
  placeholder = '',
  titleStyle = {},
  inputStyle = {},
  onChangeText = () => {},
  value = '',
  inputprops = {},
  onBlur = () => {},
  onFocus = () => {},
  inputType = 'default',
  autoFocus = false,
  secureTextEntry = false,
  leftIcon = null,
  rightIcon = null,
  errorMessage = '',
  containerStyle = {},
  inputContainerStyle = {},
  label = '',
  errorStyle = {},
  disabledInputStyle = {},
  onEndEditing = () => {},
  renderErrorMessage = false,
  multiline = false,
  maxLength,
  editable = true
}) {
  const { colors: themeColors } = useTheme();

  const styles = useMemo(() => StyleSheet.create({
    container: {
      backgroundColor: themeColors.anti_flash_white_color || '#F5F5F5',
      borderRadius: SW(7),
      paddingHorizontal: SW(10),
      paddingVertical: SH(8),
      ...containerStyle,
    },
    labelStyle: {
      fontFamily: Fonts.Metropolis_SemiBold,
      fontSize: SF(14),
      marginBottom: SH(4),
      color: themeColors.black_text_color || '#000',
      ...titleStyle,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: themeColors.anti_flash_white_color || '#F5F5F5',
      borderRadius: SW(7),
      ...inputContainerStyle,
    },
    textInput: {
      flex: 1,
      fontSize: SF(17),
      fontFamily: Fonts.Metropolis_SemiBold,
      color: themeColors.black_text_color || '#000',
      textAlignVertical: 'top',
      ...inputStyle,
    },
    errorStyle: {
      color: themeColors.red || '#FF0000',
      fontFamily: Fonts.Poppins_Regular,
      fontSize: SF(12),
      marginTop: SH(4),
      display: errorMessage === '' ? 'none' : 'flex',
      ...errorStyle,
    },
    disabledInput: {
      backgroundColor: themeColors.bgwhite || '#EEE',
      opacity: 0.6,
      ...disabledInputStyle,
    }
  }), [
    themeColors,
    titleStyle,
    containerStyle,
    inputContainerStyle,
    inputStyle,
    errorStyle,
    disabledInputStyle,
    errorMessage
  ]);

  return (
    <View style={styles.container}>
      {label || title ? <Text style={styles.labelStyle}>{label || title}</Text> : null}
      <View style={styles.inputWrapper}>
        {leftIcon}
        <TextInput
          placeholder={placeholder}
          style={[
            styles.textInput,
            !editable && styles.disabledInput,
          ]}
          onChangeText={onChangeText}
          value={value}
          onFocus={onFocus}
          onBlur={onBlur}
          onEndEditing={onEndEditing}
          autoFocus={autoFocus}
          secureTextEntry={secureTextEntry}
          keyboardType={inputType}
          multiline={multiline}
          maxLength={maxLength}
          editable={editable}
          {...inputprops}
        />
        {rightIcon}
      </View>
      {renderErrorMessage && <Text style={styles.errorStyle}>{errorMessage}</Text>}
    </View>
  );
}

export default Input;