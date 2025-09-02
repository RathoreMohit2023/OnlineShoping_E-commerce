import React, {useMemo} from 'react';
import {Text, View, TouchableOpacity, Image} from 'react-native';
import {HometabStyle} from '../../styles';
import {Colors} from '../../utils';
import {LinearGradientFlat, Spacing} from '../../components';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';

const HomeSliderFlatFun = props => {
  const {index, onPress, item} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
  return (
    <>
      <TouchableOpacity
        style={HometabStyles.minviewfunction}
        onPress={() => onPress()}>
        <Image
          style={HometabStyles.imagsetstyle}
          // resizeMode="contain"
          source={{uri: item.imge}}
        />
      </TouchableOpacity>
    </>
  );
};

export default HomeSliderFlatFun;
