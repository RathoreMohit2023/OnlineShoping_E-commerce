import React, { useMemo } from "react";
import { Text, TouchableOpacity, } from "react-native";
import { DetailsScreenStyle } from '../../styles';
import { SF, SH, Colors, } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';

const DetailsTabFaltList = (props) => {
   const { item, index, setTab, tab } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const DetailsScreenStyles = useMemo(() => DetailsScreenStyle(Colors), [Colors]);

   return (
      <TouchableOpacity onPress={() => setTab(index)}>
         <Text style={[DetailsScreenStyles.tabText, tab == index && DetailsScreenStyles.tabActiveText]}>{t(item.tabTitle)}</Text>
      </TouchableOpacity>
   )
}

export default DetailsTabFaltList