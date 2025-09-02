import React, { useMemo } from "react";
import { Text, TouchableOpacity, } from "react-native";
import { useTranslation } from 'react-i18next';
import { FilterStyle } from '../../styles';
import { Colors } from '../../utils';
import { useTheme } from '@react-navigation/native';

const FilterSortFlatFun = (props) => {
   const { item, selectSort, setSelecSort, index } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const FilterStyles = useMemo(() => FilterStyle(Colors), [Colors]);

   return (
      <TouchableOpacity style={[FilterStyles.categoryBox, selectSort == index && FilterStyles.categoryActiveBox]} onPress={() => setSelecSort(index)}>
         <Text style={[FilterStyles.categoryText, selectSort == index && FilterStyles.categoryActiveText]}>{t(item.title)}</Text>
      </TouchableOpacity>
   )
}

export default FilterSortFlatFun