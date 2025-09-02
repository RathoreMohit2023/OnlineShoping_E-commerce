import React, { useMemo } from "react";
import { Text, View, Image, TouchableOpacity, } from "react-native";
import { ProductItemListStyle } from '../../styles';
import { Colors, SH, SF, widthPercent } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';
import VectorIcon from "../commoncomponets/VectoreIcons";

const ProductListFun = (props) => {
    const { item, CartHandle, ProductDatilsHandle, id, pricesymboldata, liked, LikUnlikeFun } = props;
    const { t } = useTranslation();
    const { Colors } = useTheme();
    const ProductItemListStyles = useMemo(() => ProductItemListStyle(Colors), [Colors]);

    return (
        <TouchableOpacity style={ProductItemListStyles.bgwhiteboxminviewWrap}>
            <TouchableOpacity style={ProductItemListStyles.setimageviewstyle} onPress={() => ProductDatilsHandle()}>
                <Image style={ProductItemListStyles.pharamacyimagestyle} resizeMode="contain" source={{ uri: item?.images[0]?.src }} />
            </TouchableOpacity>
            <Spacing />
            <View style={ProductItemListStyles.itemBoxStyle}>
                <TouchableOpacity onPress={() => ProductDatilsHandle()}>
                    <Text style={ProductItemListStyles.textProductItemListStylesimple}>{t(item.name)}</Text>
                </TouchableOpacity>
                {
                    item.price ? <View style={ProductItemListStyles.justicenterflexrow}>
                        <Text style={ProductItemListStyles.priceText}>{pricesymboldata}{t(item.price)}
                            <Text style={ProductItemListStyles.setratingtextstyle}>{' '}({t(item.average_rating)}{<VectorIcon icon="AntDesign" size={SF(14)} name="star" color={Colors.banana_Yellow_color} />})</Text>
                        </Text>
                    </View> : <View style={ProductItemListStyles.justicenterflexrow}>
                        <Text style={ProductItemListStyles.priceText}>{pricesymboldata}N/A
                            <Text style={ProductItemListStyles.setratingtextstyle}>{' '}({t(item.average_rating)}{<VectorIcon icon="AntDesign" size={SF(14)} name="star" color={Colors.banana_Yellow_color} />})</Text>
                        </Text>
                    </View>
                }
            </View>
            <TouchableOpacity
                onPress={() => LikUnlikeFun(item.id)} style={ProductItemListStyles.HeartIconLike}>
                <VectorIcon 
                    icon="FontAwesome"
                    name={liked.includes(id) ? "heart" : "heart"}
                    size={SF(20)}
                    style={{ color: liked.includes(id) ? Colors.theme_background : Colors.gray_text_color }}
                />
            </TouchableOpacity>
            {/* <TouchableOpacity style={ProductItemListStyles.setplusbgcolorset} onPress={() => CartHandle()}>
                <VectorIcon icon="Entypo" name="plus" size={SF(20)} color={Colors.white_text_color} />
            </TouchableOpacity>
            <Spacing space={SH(15)} /> */}
        </TouchableOpacity>
    )
}

export default ProductListFun