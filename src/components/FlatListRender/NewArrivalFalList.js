import React, { useMemo } from 'react';
import { View, TouchableOpacity, Text, Image } from "react-native";
import { HometabStyle } from '../../styles';
import { SH, SF, Colors } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';
import VectorIcon from '../commoncomponets/VectoreIcons';

const NewArrivalFalList = (props) => {
   const { item, onPress, pricesymboldata, liked, index, LikUnlikeFun } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
   return (
      <TouchableOpacity onPress={() => onPress()} style={HometabStyles.newArrivalBox}>
         <Image source={item.itemImg} style={HometabStyles.newArrivalItemImage} />
         <Spacing space={SH(5)} />
         <Text style={HometabStyles.brandName}>{t(item.brandName)}</Text>
         <View style={HometabStyles.flexRowAlcen}>
            <Text style={HometabStyles.pricCutTagStyle}>{pricesymboldata}{t(item.Price_Cut_Item_Label)}</Text>
            <Text style={HometabStyles.pricetagStyle}>{pricesymboldata}{t(item.Price_Item_Label)}</Text>
         </View>
         <TouchableOpacity
            onPress={() => LikUnlikeFun(index)} style={HometabStyles.newHeartIconLike}>
            <VectorIcon icon="Ionicons"
               name="bookmark"
               size={SF(25)}
               style={{ color: liked.includes(index) ? Colors.theme_background : Colors.LighGrey }}
            />
         </TouchableOpacity>
         <View style={HometabStyles.DiscountBox}>
            <Text style={HometabStyles.discountText}>{t(item.discount)}</Text>
         </View>
      </TouchableOpacity>
   )
}

export default NewArrivalFalList