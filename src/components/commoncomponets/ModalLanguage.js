import React, { useState, useMemo } from "react";
import { View, FlatList, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LanguageStyles } from '../../styles';
import { SF } from '../../utils';
import { useTheme } from '@react-navigation/native';
import VectorIcon from "../commoncomponets/VectoreIcons";
import ModalComponent from "../commoncomponets/ModalComponent";
import LanguageSelectFlat from "./LanguageSelectFlat";

export const LanguageDropdownDataArray = [
  { label: "English_Label", value: 'en' },
  { label: "Arabic_Label", value: 'ara' },
  { label: "Spanish_Label", value: 'Spa' },
  { label: "French_Label", value: 'Fr' },
  { label: "Hindi_Label", value: 'Hi' },
];

const ModalLanguage = (props) => {
  const { Colors } = useTheme();
  const LanguageStyless = useMemo(() => LanguageStyles(Colors), [Colors]);
  const { modalVisible, setModalVisible, onCloseRequest, changeLang } = props;
  const { t } = useTranslation();
  
  const [isFocus, setIsFocus] = useState(false);
  const [iconChangeIndex, setIconChangeIndex] = useState(null);
  const [currentSelectedValue, setCurrentSelectedValue] = useState('en');

  const memoizedLanguageData = useMemo(() => LanguageDropdownDataArray, []);

  const handleItemPress = (item, index) => {
    setCurrentSelectedValue(item.value);
    setIconChangeIndex(index);
    
    if (changeLang) {
      changeLang(item.value);
    }
    setModalVisible(false);
  };

  return (
    <ModalComponent
      modalVisible={modalVisible}
      setModalVisible={setModalVisible}
      close={onCloseRequest}
    >
      <View style={LanguageStyless.LanguageViewStyleModal}>
        <View style={LanguageStyless.FlexViewStyle}>
          <TouchableOpacity
            style={LanguageStyless.CloseButtonStyle}
            onPress={() => setModalVisible(false)}
          >
            <VectorIcon
              name="window-close"
              icon="FontAwesome"
              size={SF(35)}
              color={Colors.theme_background_second}
            />
          </TouchableOpacity>
        </View>
        <FlatList
          data={memoizedLanguageData}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <LanguageSelectFlat
              item={item}
              index={index}
              setIsFocus={setIsFocus}
              isActive={item.value === currentSelectedValue}
              IconChange={iconChangeIndex === index ? 'check-circle' : ''}
              selectLanguage={currentSelectedValue}
              onPress={() => handleItemPress(item, index)}
            />
          )}
          keyExtractor={(item) => item.value}
        />
      </View>
    </ModalComponent>
  );
};

export default ModalLanguage;