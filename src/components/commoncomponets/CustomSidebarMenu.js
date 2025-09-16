import React, {useState, useMemo} from 'react';
import {Text, View, TouchableOpacity, ScrollView, Image, Alert} from 'react-native';
import {CustomeSlidebar} from '../../styles';
import {RouteName} from '../../routes';
import {useTranslation} from 'react-i18next';
import {useNavigation, useTheme} from '@react-navigation/native';
import {SF} from '../../utils';
import images from '../../index';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchUsername} from '../../routes/AuthUtils';
import {useDispatch, useSelector} from 'react-redux';
import {logout} from '../../redux/action/GetUserDetailsAction';
import {clearOrdersAction} from '../../redux/action/GetOrderAction';
import {clearAddAddressAction} from '../../redux/action/GetAdressAction';
import {CleanCartAction} from '../../redux/action/GetCartAction';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import VectorIcon from './VectoreIcons';
import ConfirmationAlert from './ConfirmationAlert';

const CustomSidebarMenu = props => {
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const CustomeSlidebars = useMemo(() => CustomeSlidebar(Colors), [Colors]);
  const {SettingData} = useSelector(state => state.settingReducer) || {};
  const {UserData} = useSelector(state => state.getUserDetailsReducer) || {};
  const {Add} = useSelector(state => state.getAddressReducer) || {};
  const {navigation} = props;
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const dispatch = useDispatch();
  let alertdata = {
    logout: t('Are_You_Sure_logout'),
  };
  const onoknutton = async () => {
    try {
      await AsyncStorage.removeItem('User');
      await AsyncStorage.removeItem('jwt_token');
      await AsyncStorage.removeItem('session');
      await AsyncStorage.removeItem('token');
      await GoogleSignin.signOut();
      // console.log('User removed from AsyncStorage');
      dispatch(logout());
      dispatch(clearOrdersAction());
      dispatch(clearAddAddressAction());
      dispatch(CleanCartAction());
      fetchUsername(navigation);
    } catch (error) {
      console.error('Error removing user from AsyncStorage:', error);
    }
  };
  const Onpressfunction = e => {
    navigation.toggleDrawer();
    navigation.navigate(e);
  };

  return (
    <ScrollView 
    showsVerticalScrollIndicator={false}
    >
      <View style={CustomeSlidebars.customslidebarmenu}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 10,
          }}>
          {SettingData && SettingData.logo_url ? (
            // <Image
            //   source={{uri: SettingData?.logo_url}}
            //   resizeMode="contain"
            //   width={80}
            //   height={80}
            // />
            <Image resizeMode="cover" 
            source={require("../../assets/images/my_app_logo.png")}
            // source={images.logo} 
            style={{width: 100, height: 100}}/>
              // <Image style={{width: 100, height: 100}} resizeMode="cover" source={require("../../../../src/images/myApplogo.png")} />
          ) : (
            // <Image resizeMode="cover" source={images.AppLogo} style={{width: 100, height: 100}}/>
            <Image style={{width: 100, height: 100}} resizeMode="cover" 
            source={require("../../assets/images/my_app_logo.png")}
            // source={images.logo} 
            />
          )}
        </View>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.HOME_TAB)}>
          <VectorIcon
            icon="FontAwesome"
            name="home"
            style={CustomeSlidebars.setwidth}
            size={SF(23)}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>{t('Home_Label')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.OFFERS_TAB)}>
          <VectorIcon
            icon="MaterialIcons"
            name="local-offer"
            style={CustomeSlidebars.setwidth}
            color={Colors.theme_background}
            size={SF(23)}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('Offers_Label')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.CART_TAB)}>
          <VectorIcon
            icon="AntDesign"
            name="shoppingcart"
            style={CustomeSlidebars.setwidth}
            color={Colors.theme_background}
            size={SF(23)}
          />
          <Text style={CustomeSlidebars.hometextstyle}>{t('Cart_Label')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.ACCOUNT_TAB_SET)}>
          <VectorIcon
            icon="FontAwesome"
            name="user-o"
            size={SF(23)}
            style={CustomeSlidebars.setwidth}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('Account_Label')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => {
            if (UserData && UserData.id) {
              Onpressfunction(RouteName.EDIT_LOCATION_SCREEN);
            } else {
              Alert.alert('Login Required', 'Please log in to continue.');
            }
          }}>
          <VectorIcon
            icon="FontAwesome"
            name="map-marker"
            size={SF(23)}
            style={CustomeSlidebars.setwidth}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('Saved_Addresses_Label')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.YOUR_ORDER_SCREEN)}>
          <VectorIcon
            icon="Ionicons"
            name="refresh"
            size={SF(23)}
            style={CustomeSlidebars.setwidth}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('My_Orders_Label')}
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity style={CustomeSlidebars.flexrowset} onPress={
          () => Onpressfunction(RouteName.ORDER_TAB_SCREEN)
        }>
          <VectorIcon icon="MaterialIcons" name="track-changes" size={SF(23)} style={CustomeSlidebars.setwidth} color={Colors.theme_background} />
          <Text style={CustomeSlidebars.hometextstyle}>{t("Track_Order_Label")}</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.NOTIFICATION_SCREEN)}>
          <VectorIcon
            icon="Ionicons"
            name="notifications-outline"
            style={CustomeSlidebars.setwidth}
            size={SF(23)}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('Notification_Text')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CustomeSlidebars.flexrowset}
          onPress={() => Onpressfunction(RouteName.SETTTING_SCREEN)}>
          <VectorIcon
            icon="AntDesign"
            name="setting"
            style={CustomeSlidebars.setwidth}
            size={SF(23)}
            color={Colors.theme_background}
          />
          <Text style={CustomeSlidebars.hometextstyle}>
            {t('Setting_Label')}
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity style={CustomeSlidebars.flexrowset} onPress={
          () => Onpressfunction(RouteName.CHAT_SCREEN)
        }>
          <VectorIcon icon="Ionicons" name="chatbox-ellipses-outline" style={CustomeSlidebars.setwidth} size={SF(23)} color={Colors.theme_background} />
          <Text style={CustomeSlidebars.hometextstyle}>{t("Chat_Text")}</Text>
        </TouchableOpacity> */}
        {/* <TouchableOpacity style={CustomeSlidebars.flexrowset} onPress={
          () => Onpressfunction(RouteName.HELP_SCREEN)
        }>
          <VectorIcon icon="FontAwesome5" name="hands-helping" size={SF(23)} style={CustomeSlidebars.setwidth} color={Colors.theme_background} />
          <Text style={CustomeSlidebars.hometextstyle}>{t("Help_Text")}</Text>
        </TouchableOpacity> */}
        {UserData && UserData.id ? (
          <View style={CustomeSlidebars.settingandlogout}>
            <TouchableOpacity
              style={CustomeSlidebars.flexrowset}
              onPress={() => {
                setAlertVisible(true);
                setAlertMessage(alertdata.logout);
              }}>
                 <VectorIcon
                  icon="Ionicons"
                  name="log-out"
                  style={CustomeSlidebars.setwidth}
                  size={SF(23)}
                  color={Colors.theme_background}
                /> 
             
              <Text style={CustomeSlidebars.hometextstyle}>{t('Log_Out')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={CustomeSlidebars.settingandlogout}>
            <TouchableOpacity
              style={CustomeSlidebars.flexrowset}
              onPress={() =>
                navigation.replace(RouteName.LOGIN_AND_REGISTRATION)
              }>
              <VectorIcon
                icon="Ionicons"
                name="log-in"
                style={CustomeSlidebars.setwidth}
                size={SF(23)}
                color={Colors.theme_background}
              />
              <Text style={CustomeSlidebars.hometextstyle}>
                {t('Login_Label')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      <ConfirmationAlert
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPressCancel={() => setAlertVisible(!alertVisible)}
        onPress={() => {
          setAlertVisible(!alertVisible), onoknutton();
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Ok')}
        animationIcon={true}
        source={images.logout}
        Lottiewidthstyle={CustomeSlidebars.logoutStyel}
      />
    </ScrollView>
  );
};
export default CustomSidebarMenu;
