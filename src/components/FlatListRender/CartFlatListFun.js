import React, { useMemo } from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import { CartTabStyle } from '../../styles';
import { Colors as DefaultColors, SF, SH } from '../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';
import VectorIcon from '../commoncomponets/VectoreIcons';

const CartFlatListFun = ({
  item = {},
  pricesymboldata = '₹',
  handleIncrease = () => {},
  handleDecrease = () => {},
  RemoveItemFun = () => {},
}) => {
  const { t } = useTranslation();
  const { Colors = DefaultColors } = useTheme();
  const CartTabStyles = useMemo(() => CartTabStyle(Colors), [Colors]);

  const quantity = item?.quantity ?? 1;
  const productName = item?.product_name ?? '';
  const imageUrl = item?.image_url ?? '';
  const size = item?.attributes?.pa_size;
  const color = item?.attributes?.color;
  const totalPrice = (item?.price ?? 0) * quantity;

  return (
    <View style={[CartTabStyles.flexminviewcount, CartTabStyles.bgcolorset]}>
      <View style={CartTabStyles.flexiconandimagetext}>
        <Image
          style={CartTabStyles.setimagehightwidth}
          resizeMode="contain"
          source={{ uri: imageUrl }}
        />
      </View>

      <View style={CartTabStyles.rightBoxCart}>
        <Spacing />
        <Text style={CartTabStyles.pistahouse}>{t(productName)}</Text>
        <Spacing space={SH(5)} />
        {size && <Text style={CartTabStyles.digitalsawtwext}>Size: {size}</Text>}
        {color && <Text style={CartTabStyles.digitalsawtwext}>Color: {color}</Text>}

        <Spacing space={SH(5)} />
        <View style={[CartTabStyles.setplusminusflex, CartTabStyles.bgcolorset]}>
          <TouchableOpacity onPress={handleDecrease}>
            <VectorIcon
              icon="AntDesign"
              name="minuscircle"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>

          <Text style={CartTabStyles.minustextstyle}>{quantity}</Text>

          <TouchableOpacity onPress={handleIncrease}>
            <VectorIcon
              icon="AntDesign"
              name="pluscircle"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>

          <TouchableOpacity style={CartTabStyles.removeItemIcon} onPress={RemoveItemFun}>
            <VectorIcon
              icon="AntDesign"
              name="delete"
              size={SF(20)}
              color={Colors.bg_red}
            />
          </TouchableOpacity>
        </View>

        <Spacing space={SH(5)} />
        <TouchableOpacity>
          <Text style={CartTabStyles.digitalsawtwext}>
            {pricesymboldata} {totalPrice}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartFlatListFun;
