import React, { useMemo } from "react";
import { Text, View, } from "react-native";
import { DetailsScreenStyle } from '../../styles';
import { SF, SH, Colors, } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';

const WatchSpecificationFlatList = (props) => {
   const { item, } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const DetailsScreenStyles = useMemo(() => DetailsScreenStyle(Colors), [Colors]);

   return (
      <View style={DetailsScreenStyles.specRow}>
         <Text style={DetailsScreenStyles.specLabel}>{t(item.label)}:</Text>
         <Text style={DetailsScreenStyles.specValue}>{t(item.value)}</Text>
      </View>
   )
}

export default WatchSpecificationFlatList