import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { HometabStyle } from '../../styles';
import { useTranslation } from 'react-i18next';
import Spacing from '../commoncomponets/Spacing';
import { SH } from '../../utils';

const ColorFlatList = ({ selectedSize, ProductVariation, selectedColor, setSelectedColor, Product }) => {
  const { Colors } = useTheme();
  const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);
  const { t } = useTranslation();

  const uniqueColors = useMemo(() => {
    if (ProductVariation && Product) {
      let colors = [];
      if (selectedSize) {
        colors = ProductVariation.filter(variation => {
          const attributes = variation.attributes.length > 0 ? variation.attributes : Product.attributes;
          return attributes.find(attr => attr.name === 'size' ||  attr.name === 'Size' && attr?.option?.toLowerCase() === selectedSize.toLowerCase());
        }).map(variation => {
          const attributes = variation.attributes.length > 0 ? variation.attributes : Product.attributes;
          return attributes.find(attr => attr.name === 'color' || attr.name === 'Color')?.option;
        });
      } else {
        colors = ProductVariation.map(variation => {
          const attributes = variation.attributes.length > 0 ? variation.attributes : Product.attributes;
          return attributes.find(attr => attr.name === 'color' || attr.name === 'Color')?.option;
        });
      }
      return [...new Set(colors)];
    }
    return [];
  }, [selectedSize, ProductVariation, Product]);

  return (
    <View>
      <Text style={{ color: '#000000', fontWeight: 'bold' }}>
        Color: {selectedColor ? selectedColor : ''}
      </Text>
      <Spacing space={SH(10)} />
      <FlatList
        data={uniqueColors}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={selectedColor === item ? HometabStyles.selectedSize : HometabStyles.unselectedSize}
            onPress={() => setSelectedColor(item)}
          >
            <Text style={selectedColor === item ? HometabStyles.CategoryTextwhite : HometabStyles.CategoryTextStyle}>
              {t(item)}
            </Text>
          </TouchableOpacity>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 5 }}
      />
    </View>
  );
};

export default ColorFlatList;
