import React, { useMemo } from "react";
import { Text, View, TouchableOpacity, Image } from "react-native";
import { SearchPopularPeoductStyle } from '../../styles';
import { SF } from "../../../utils";
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';

const SearchPopularFlattFun = ({ item = {}, onPress = () => {} }) => {
  const { t } = useTranslation();
  const { Colors } = useTheme();

  const styles = useMemo(() => SearchPopularPeoductStyle(Colors), [Colors]);

  const imageUrl = item?.images?.[0]?.src || '';

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.setflexviewdata, styles.searchtextlist]}>
        <View>
          <Image
            style={styles.imagsetstylefredrice}
            resizeMode="contain"
            source={{ uri: imageUrl }}
          />
        </View>
        <View style={styles.textflexview}>
          <View style={styles.setflextext}>
            <Text style={styles.textboldstyle}>{t(item?.name || '')}</Text>
            <Text style={styles.textboldstyletwo}>₹ {item?.price || '0'}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SearchPopularFlattFun;
