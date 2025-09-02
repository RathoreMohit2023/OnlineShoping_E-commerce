import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from "react-native";
import { HometabStyle } from '../../styles';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';

const SizeFlatList = (props) => {
   const { Colors } = useTheme();
   const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
   const { onPress, item, slectdate, } = props;
   const { t } = useTranslation();

  
   return (
      <TouchableOpacity onPress={() => onPress()} style={slectdate === item ? HometabStyles.selectedSize : HometabStyles.unselectedSize}>
         <Text style={slectdate === item ? HometabStyles.CategoryTextwhite : HometabStyles.CategoryTextStyle}>{t(item)}</Text>
      </TouchableOpacity >
   )
}
export default SizeFlatList