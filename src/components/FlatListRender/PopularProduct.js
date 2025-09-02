import React, {useMemo} from 'react';
import {View, TouchableOpacity, Text, Image} from 'react-native';
import {HometabStyle} from '../../styles';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';

const PopularProduct = props => {
  const {item, onPress} = props;
  // console.log(item.images, 'cccc');
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
  return (
    <TouchableOpacity onPress={() => onPress()}>
      <View style={HometabStyles.PopaularProductList}>
        <View>
          <View style={HometabStyles.imagecenterstyle}>
            <Image
              style={HometabStyles.PopularImageStyle}
              resizeMode="contain"
              source={{uri: item?.images[0]?.src}}
            />
          </View>
          <Spacing />
          <Text style={HometabStyles.textsetfood}>{t(item.name)}</Text>
          {item.price ? (
            <Text style={HometabStyles.textset}>₹{item.price}</Text>
          ) : (
            <Text style={HometabStyles.textset}>₹ N/A</Text>
          )}
          <Spacing />
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default PopularProduct;
