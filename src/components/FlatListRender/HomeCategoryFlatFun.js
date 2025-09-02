import React, {useMemo} from 'react';
import {View, TouchableOpacity, Text, Image} from 'react-native';
import {HometabStyle} from '../../styles';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import Spacing from '../commoncomponets/Spacing';

const HomeCategoryFlatFun = props => {
  const {item, onPress} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
  return (
    <TouchableOpacity onPress={() => onPress()}>
      <View style={HometabStyles.widtsetnew}>
        <View>
          <View style={HometabStyles.imagecenterstyle}>
            <Image
              style={HometabStyles.imagsetstylefoodyitemdata}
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
        {/* <View style={HometabStyles.DiscountViewSet}>
          <Text style={HometabStyles.DiscountTextOff}>20% off</Text>
        </View> */}
      </View>
    </TouchableOpacity>
  );
};

export default HomeCategoryFlatFun;
