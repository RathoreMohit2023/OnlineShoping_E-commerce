import React, { useState, useMemo, useEffect, useCallback } from 'react';
import './i18n';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LanguageStyles } from '../../../styles';
import { RouteName } from '../../../routes';
import { SH, Colors, SF } from '../../../utils';
import LottieView from 'lottie-react-native';
import VectorIcon from '../../../components/commoncomponets/VectoreIcons';
import Buttons from '../../../components/commoncomponets/Button';
import ModalLanguage, { LanguageDropdownDataArray } from '../../../components/commoncomponets/ModalLanguage';

const languageAnimation = require('../../../assets/images/LottieAnimation/languageanimation.json');

const Translation = (props) => {
  const { navigation } = props;
  const { t, i18n } = useTranslation();
  const themeColors = Colors;

  const [modalVisible, setModalVisible] = useState(false);

  const getLabelForCode = useCallback((langCode) => {
    const language = LanguageDropdownDataArray.find(l => l.value === langCode);
    return language ? t(language.label) : t("English_Label");
  }, [t]);

  const [selectLabel, setSelectLabel] = useState(() => getLabelForCode(i18n.language.split('-')[0]));

  const LanguageStyless = useMemo(() => LanguageStyles(themeColors), [themeColors]);

  useEffect(() => {
    const handleLanguageChanged = (lng) => {
      setSelectLabel(getLabelForCode(lng.split('-')[0]));
    };
    i18n.on('languageChanged', handleLanguageChanged);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n, getLabelForCode]);

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode)
      .then(() => {
        console.log(`Language changed to ${langCode}`);
      })
      .catch(err => {
        console.error("Failed to change language:", err);
      });
    setModalVisible(false);
  };

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle={'dark-content'} />
      <View style={LanguageStyless.MinView}>
        <LottieView
          source={languageAnimation}
          autoPlay
          loop
          style={LanguageStyless.LottieViewStyle}
        />
        <TouchableOpacity onPress={() => setModalVisible(true)} style={LanguageStyless.SelectTagWrap}>
          <Text style={LanguageStyless.SelectText}>{selectLabel}</Text>
          <View style={LanguageStyless.DropDownIcon}>
            <VectorIcon icon="FontAwesome" name="chevron-down" color={themeColors.theme_background} size={SF(25)} />
          </View>
        </TouchableOpacity>
        
        <ModalLanguage
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          onCloseRequest={() => setModalVisible(false)}
          changeLang={handleLanguageChange}
        />
        
        <View style={LanguageStyless.BtnVieStyle}>
          <Buttons title={t("Confirm_Text")} onPress={() => navigation.navigate(RouteName.LOGIN_AND_REGISTRATION)} />
        </View>
      </View>
    </>
  );
};

export default Translation;