import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { useSelector } from 'react-redux';
import HomeSliderFlatFun from './HomeSliderFlatFun';

const HomeFirstImageSlider = props => {
  const [carouselItems, setCarouselItems] = useState([]);
  const { SettingData } = useSelector(state => state.settingReducer) || {};
  
  useEffect(() => {
    if (SettingData && SettingData.images) {
      const imageArray = Object.values(SettingData.images).map(imageUrl => ({
        imge: imageUrl,
      }));
      setCarouselItems(imageArray);
    }
  }, [SettingData]);

  const { onPress } = props;

  return (
    <View>
      <FlatList
        data={carouselItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <HomeSliderFlatFun
            index={index}
            item={item}
            onPress={() => onPress()}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 15 }}
      />
    </View>
  );
};

export default HomeFirstImageSlider;
