import React, { useMemo } from "react";
import { Text, TouchableOpacity, } from "react-native";
import { useTranslation } from 'react-i18next';
import { FilterStyle } from '../../styles';
import { Colors } from '../../utils';
import { useTheme } from '@react-navigation/native';

const FilterCategoryFlatFun = (props) => {
   const { item, selectCategory, setSelectCategoty, index } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const FilterStyles = useMemo(() => FilterStyle(Colors), [Colors]);

   return (
      <TouchableOpacity style={[FilterStyles.categoryBox, selectCategory == index && FilterStyles.categoryActiveBox]} onPress={() => setSelectCategoty(index)}>
         <Text style={[FilterStyles.categoryText, selectCategory == index && FilterStyles.categoryActiveText]}>{t(item.title)}</Text>
      </TouchableOpacity>
   )
}

export default FilterCategoryFlatFun