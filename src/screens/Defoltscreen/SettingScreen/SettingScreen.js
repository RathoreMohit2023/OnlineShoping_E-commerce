import React, { useCallback, useState, useMemo, useEffect } from "react";
import { View,Text,TouchableOpacity, FlatList, StatusBar } from "react-native";
import { SettingScreenStyle, LanguageStyles } from "../../../styles";
import {SF} from "../../../utils";
import { useTranslation } from "react-i18next";
import { useNavigation, useTheme } from '@react-navigation/native';
import VectorIcon from "../../../components/commoncomponets/VectoreIcons";
import SettingFlatList from "../../../components/FlatListRender/SettingFlatList";
import ModalLanguage, { LanguageDropdownDataArray } from "../../../components/commoncomponets/ModalLanguage";
import Spacing from "../../../components/commoncomponets/Spacing";
import { RouteName } from "../../../routes";
import { ScrollView } from "react-native-virtualized-view";
  

const SettingScreen = () => {
  const navigation = useNavigation();
  // const navigation = props;
  const {t, i18n} = useTranslation();
  const {Colors} = useTheme();
  const SettingScreenStyles = useMemo(() => SettingScreenStyle(Colors), [Colors]);
  const LanguageStyle = useMemo(() => LanguageStyles(Colors), [Colors]);
  const [modalVisible, setModalVisible] = useState(false);
  let englishLanguage = t("English");
  const [selectLabel, setSelectLabel] = useState(t(englishLanguage)); 
  
  const getLabelForCode = useCallback((langcode) => {
    const language = LanguageDropdownDataArray.find(l => l.value === langcode);
    return language ? t(language.label) : t("English");
  }, [t]);

  useEffect(() => {
    const handleLanguageChanged = (lng) => {
      setSelectLabel(getLabelForCode(lng.split('-')[0]));
    };
    i18n.on('languageChanged', handleLanguageChanged);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [getLabelForCode, i18n]);

  const handleLanguageChanged = (langcode) => {
    i18n.changeLanguage(langcode)
      .then(() => {
        console.log(`Language changed to ${langcode}`);
      })
      .catch(err => {
        console.error("Failed to change language:", err);
      });
      setModalVisible(false);
  };

  const Settingdatalist = [
    // {
    //   "id": 1,
    //   "textbold": "Add_A_Place_Label",
    //   "text": "In_Case_Something_Label",
    //   "uri": RouteName.ALL_BOOK_MARK_SCREEN,
    // },
    // {
    //   "id": 2,
    //   "textbold": "Places_You_Added_Label",
    //   "text": "Setting_Line_Label_2",
    //   "uri": RouteName.ALL_BOOK_MARK_SCREEN,
    // },

    {
      "id": 3,
      "textbold": "Edit_Profile",
      "text": "Change_Your_Label",
      "uri": RouteName.EDIT_PROFILE_SCREEN,
    },
    // {
    //   "id": 4,
    //   "textbold": "Notification_Settings_Label",
    //   "text": "Define_What_Alerts_Label",
    //   "uri": RouteName.NOTIFICATION_SCREEN,
    // },
    // {
    //   "id": 5,
    //   "textbold": "Account_Settings_Label",
    //   "text": "Chenge_Label",
    //   "uri": RouteName.SETTTING_SCREEN,
    // },

  ]

  return(
    <View style={SettingScreenStyles.minstyleviewphotograpgy}>
      <StatusBar backgroundColor={Colors.bgwhite} barStyle={'dark-content'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={SettingScreenStyles.minflexview}>
          <View style={SettingScreenStyles.minviewsigninscreen}>
            <FlatList 
              data={Settingdatalist}
              renderItem={({item}) => (<SettingFlatList item={item} onPress={() => navigation.navigate(RouteName.EDIT_PROFILE_SCREEN)}
              />)}
              keyExtractor={item => item.id}
            />  
            <Spacing />
            <Text style={LanguageStyle.Settingtext}>{t("Select_Language_label")}</Text>
            <TouchableOpacity onPress={() => setModalVisible(true)} style={LanguageStyle.SettingStyle}>
            <Text style={LanguageStyle.SelectText}>{selectLabel}</Text>
              <View style={LanguageStyle.DropDownIcon}>
                <VectorIcon icon="FontAwesome" name="chevron-down" color={Colors.black_text_color} size={SF(25)} />
              </View>
            </TouchableOpacity>
            <ModalLanguage
              modalVisible={modalVisible}
              setModalVisible={setModalVisible}
              onCloseRequest={() => setModalVisible(false)}
              changeLang={handleLanguageChanged}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default SettingScreen;