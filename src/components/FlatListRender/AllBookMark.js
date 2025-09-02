import React, { useMemo } from "react";
import { Text, View, Image, TouchableOpacity, } from "react-native";
import { ProductItemListStyle } from '../../styles';
import { Colors, SH, SF } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Spacing from "../commoncomponets/Spacing";
import VectorIcon from "../commoncomponets/VectoreIcons";

const AllBookMark = (props) => {
   const { item, CartHandle, ProductDatilsHandle, id, pricesymboldata, liked, LikUnlikeFun } = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const ProductItemListStyles = useMemo(() => ProductItemListStyle(Colors), [Colors]);
   return (
      <TouchableOpacity style={ProductItemListStyles.bgwhiteboxminviewWrap}>
         <TouchableOpacity style={ProductItemListStyles.setimageviewstyle} onPress={() => ProductDatilsHandle()}>
            <Image style={ProductItemListStyles.pharamacyimagestyle} resizeMode="contain" source={{ uri: item?.image }} />
         </TouchableOpacity>
         <Spacing />
         <View style={ProductItemListStyles.itemBoxStyle}>
            <TouchableOpacity onPress={() => ProductDatilsHandle()}>
               <Text style={ProductItemListStyles.textProductItemListStylesimple}>{t(item.name)}</Text>
            </TouchableOpacity>
            <View style={ProductItemListStyles.justicenterflexrow}>
               <Text style={ProductItemListStyles.textProductItemListStylesimple}>{pricesymboldata} {t(item.price)}
                  <Text style={ProductItemListStyles.setratingtextstyle}>{' '}({t(item.avarage_rating)}{<VectorIcon icon="AntDesign" size={SF(14)} name="star" color={Colors.banana_Yellow_color} />})</Text>
               </Text>
            </View>
         </View>
         <TouchableOpacity
            onPress={() => LikUnlikeFun(id)} style={ProductItemListStyles.HeartIconLike}>
            <VectorIcon icon="Ionicons"
               name="heart"
               size={SF(25)}
               style={{ color: liked.includes(id) ?  Colors.theme_background : Colors.LighGrey }}
            />
         </TouchableOpacity>
      </TouchableOpacity>
   )
}


export default AllBookMark