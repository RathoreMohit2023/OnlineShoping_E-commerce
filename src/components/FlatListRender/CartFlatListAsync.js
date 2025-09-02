import React, {useMemo} from 'react';
import {Text, View, Image, TouchableOpacity} from 'react-native';
import {CartTabStyle} from '../../styles';
import {Colors, SF, SH} from '../../utils';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';
import VectorIcon from '../commoncomponets/VectoreIcons';
const CartFlatListAsync = props => {
  const {item, pricesymboldata, handleIncrease, handleDecrease, RemoveCartAsync} =
    props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const CartTabStyles = useMemo(() => CartTabStyle(Colors), [Colors]);
  return (
    <View style={[CartTabStyles.flexminviewcount, CartTabStyles.bgcolorset]}>
      <View style={CartTabStyles.flexiconandimagetext}>
        <View>
          <Image
            style={CartTabStyles.setimagehightwidth}
            resizeMode="contain"
            source={{uri: item?.image_url}}
          />
        </View>
      </View>
      <View style={CartTabStyles.rightBoxCart}>
        <Spacing />
        <Text style={CartTabStyles.pistahouse}>{t(item?.product_name)}</Text>
        <Spacing space={SH(5)} />
        {/* <Text style={CartTabStyles.reviewText}>{' '}{'rating label'} < VectorIcon icon="AntDesign" name="star" size={SF(16)} color={Colors.banana_Yellow_color} /></Text>
        <Spacing space={SH(5)} /> */}
        <Text style={CartTabStyles.digitalsawtwext}> Size : {item?.attributes?.pa_size}</Text>
        {item?.attributes?.color ? (
          <Text style={CartTabStyles.digitalsawtwext}>
            {' '}
            Color : {item?.attributes?.color}
          </Text>
        ) : null}
        <Spacing space={SH(5)} />
        <View
          style={[CartTabStyles.setplusminusflex, CartTabStyles.bgcolorset]}>
          <TouchableOpacity onPress={() => handleDecrease()}>
            <VectorIcon
              icon="AntDesign"
              name="minuscircle"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>
          <Text style={CartTabStyles.minustextstyle}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => handleIncrease()}>
            <VectorIcon
              icon="AntDesign"
              name="pluscircle"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={CartTabStyles.removeItemIcon}
            onPress={RemoveCartAsync}>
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
            {pricesymboldata} {item?.price * item?.quantity}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartFlatListAsync;
