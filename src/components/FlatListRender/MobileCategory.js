import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from "react-native";
import { HometabStyle } from '../../styles';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';

const MobileCategory = (props) => {
   const { Colors } = useTheme();
   const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
   const { onPress, item, slectdate, } = props;
   const { t } = useTranslation();

  
   return (
      <TouchableOpacity onPress={() => onPress()} style={slectdate === item.id ? HometabStyles.MinViewMobileCategorytwo : HometabStyles.MinViewMobileCategory}>
         <Text style={slectdate === item.id ? HometabStyles.CategoryTextwhite : HometabStyles.CategoryTextStyle}>{t(item.name)}</Text>
      </TouchableOpacity >
   )
}
export default MobileCategory