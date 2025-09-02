import React, { useEffect, useMemo } from 'react';
import { View, Text, Image, TouchableOpacity } from "react-native";
import { HometabStyle } from '../../styles';
import { useDispatch } from "react-redux";
import Spacing from '../commoncomponets/Spacing';
import { useSelector } from "react-redux";
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { price_symbol_action } from '../../redux/action/CommonAction';
import { SH, Colors, SF, } from '../../utils';

const TopDealFlatFun = (props) => {
   const { item, onPress } = props;
   const dispatch = useDispatch();
   const { pricesymboldata } = useSelector(state => state.commonReducer) || {};
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const HometabStyles = useMemo(() => HometabStyle);

   let PriceSymbol = '₹';
   useEffect(() => {
      dispatch(price_symbol_action(PriceSymbol))
   }, []);

   return (
      <TouchableOpacity style={HometabStyles.popularItemBox} onPress={() => onPress()}>
         <View style={HometabStyles.topDealsLeftBox}>
            <Text style={HometabStyles.brandItemName}>{t(item.heading)}</Text>
            <Spacing space={SH(5)} />
            <Text style={HometabStyles.reviewText}>{t(item.info)}</Text>
            <Spacing space={SH(5)} />
            <Text style={HometabStyles.brandItemPrice}>{pricesymboldata}{t(item.price)}</Text>
         </View>
         <Image source={item.productImg} resizeMode="contain" style={HometabStyles.popularItemImg} />
      </TouchableOpacity>
   )
}

export default TopDealFlatFun