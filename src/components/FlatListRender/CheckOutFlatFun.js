import React, {useMemo} from "react";
import {Text, Image, View, TouchableOpacity} from "react-native";
import { CartTabStyle } from "../../styles";
import {Colors as DefaultColors} from "../../utils";
import {useTranslation} from "react-i18next";
import {useTheme} from "@react-navigation/native";
import Spacing from "../commoncomponets/Spacing";


const CheckOutFlatFun = ({
  ApplyCoupon = 0,
  item = {},
  onPress = () => {},
  count = 0,
  pricesymboldata = "₹",
}) => {
  const {Colors = DefaultColors} = useTheme();
  const {t} = useTranslation();
  const CartTabStyles = useMemo(() => CartTabStyle(Colors), [Colors]);

  const imageUrl = item?.image_url ?? '';
  const productName = item?.product_name ?? '';
  const size = item?.attributes?.pa_size ?? '';
  const color = item?.attributes?.color ?? '';
  const price = item?.price ?? 0;
  const quantity = item?.quantity ?? 1;

  return(
    <View style={CartTabStyles.flexminviewcount}>
      <View style={CartTabStyles.flexiconandimagetext}>
        <Image
          style={CartTabStyles.checkoutimage}
          resizeMode="contain"
          source={{uri: imageUrl}}
        />
      </View>
      <View style={CartTabStyles.rightBoxCart}>
        <Spacing />
        <Text style={CartTabStyles.pistahouse}>{t(productName.replace(/-/g, ''))}</Text>
        <Text style={CartTabStyles.emptyCartText}>Size: {size}</Text>
        { color !== '' && (
          <Text style={CartTabStyles.emptyCartText}>Color: {color}</Text>
        )}

        <Spacing />
        <View style={CartTabStyles.flexiconandimagetext}>
          <TouchableOpacity onPress={onPress}>
            <Text style={CartTabStyles.digitalsawtwext}>{pricesymboldata}{price } X {quantity}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CheckOutFlatFun;
