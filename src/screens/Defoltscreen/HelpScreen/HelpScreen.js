import React, {useState, useMemo} from "react";
import {View,Text,KeyboardAvoidingView,TouchableOpacity,Linking,ScrollView, Image} from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Spacing from "../../../components/commoncomponets/Spacing";
import ConfirmationAlert from "../../../components/commoncomponets/ConfirmationAlert";
import VectorIcon from "../../../components/commoncomponets/VectoreIcons";
import {useTranslation} from "react-i18next";
import {useTheme} from '@react-navigation/native';
import { useSelector } from "react-redux";
import { RouteName } from "../../../routes";
import images from '../../../index';

const HelpScreen = (props) => {
  const {navigation} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const HelpScreenStyles = useMemo(() => HelpScreenStyle(Colors), [Colors]);
  const [value, onChangeText] = useState('');
  const { SettingData } = useSelector(state => state.settingReducer) || {};

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  let alertOtpUpdate = {
  "logout": t('Email_Send_Successfully_label'),
  }

  const otpButton = () => {
  navigation.navigate(RouteName.HOME_TAB);
  };

  return(
    <View style={HelpScreenStyles.minstyleviewphotography}>
      <ScrollView 
        KeyboardShouldPersistTaps="handled"
        contentContainerStyle={HelpScreenStyles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
      >
        <KeyboardAvoidingView enabled>
          <View style={HelpScreenStyles.minflexview}>
            <View style={HelpScreenStyles.minviewsigninscreen}>
              <View style={HelpScreenStyles.infoContainer}>
                <Text style={HelpScreenStyles.webName}>{SettingData.website_name}</Text>
                  <Image
                    style={HelpScreenStyles.logo}
                    // source={{uri : SettingData.logo_url}}
                    source={images.logo}
                  />
                  <Text style={HelpScreenStyles.address}>{SettingData.address}</Text>
                  <View>
                    <VectorIcon icon="FontAwesome5" name="hand-point-down" size={30} color={Colors.facebook_logo_color}/>
                  </View>
                  <Spacing />
                  <TouchableOpacity
                    style={HelpScreenStyles.emailContainer}
                    onPress={() => Linking.openURL(SettingData.website_url)}>
                      <MaterialCommunityIcons name="web" size={35} color={Colors.gmail_color}/>
                      <Text style={HelpScreenStyles.email}>{SettingData.website_url}</Text>
                  </TouchableOpacity>
                  <Spacing />
                  <Text style={HelpScreenStyles.copyright}>{SettingData.copy_right}</Text>
                  <Spacing />
                  <TouchableOpacity onPress={() => Linking.openURL(`mailto:${SettingData.email}`)} 
                  style={HelpScreenStyles.emailContainer}>  
                    <MaterialCommunityIcons name="gmail" size={35} color={Colors.gmail_color}/>
                    <Text style={HelpScreenStyles.email}>{SettingData.email}</Text>
                  </TouchableOpacity>
                  <Spacing />
                  <View style={HelpScreenStyles.socialIcons}>
                    <TouchableOpacity 
                    // onPress={() => Linking.openURL(SettingData.socialIcons.facebook)}
                    onPress={() => Linking.openURL('https://www.facebook.com/')}
                    >
                      <Icon name="facebook" size={30} color={Colors.facebook_logo_color}/>
                    </TouchableOpacity>
                    <TouchableOpacity 
                    // onPress={() => Linking.openURL(SettingData.socialIcons.instagram)}
                    onPress={() => Linking.openURL('https://www.instagram.com/')}
                    >
                      <Icon name="instagram" size={30} color={Colors.instagram_logo_color}/>
                    </TouchableOpacity>
                    <TouchableOpacity 
                    // onPress={() => Linking.openURL(SettingData.socialIcons.twitter)}
                    onPress={() => Linking.openURL('https://twitter.com/')}
                    >
                      <Icon name="twitter" size={30} color={Colors.twitter_logo_color}/>
                    </TouchableOpacity>
                  </View>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
      <ConfirmationAlert 
        iconVisible={true}
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPress={() => {setAlertVisible(!alertVisible), otpButton()}}
        buttonText="Ok"
        buttonminview={HelpScreenStyles.centerBtn}
      />
    </View>
  );
};

export default HelpScreen;