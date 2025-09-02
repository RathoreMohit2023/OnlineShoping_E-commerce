import React, {
  useState,
  useMemo,
  useDebugValue,
  useEffect,
  useCallback,
} from 'react';
import {
  Text,
  View,
  Image,
  KeyboardAvoidingView,
  FlatList,
  StatusBar,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {AccountTabStyle} from '../../../styles';
import images from '../../../index';
import {RouteName} from '../../../routes';
import {SF, setAccountuserdata} from '../../../utils';
import ConfirmationAlert from '../../../components/commoncomponets/ConfirmationAlert';
import AccountLinkFlat from '../../../components/FlatListRender/AccountLinkFlat';
import Button from '../../../components/commoncomponets/Button';
import BottomTabMenu from '../../../components/commoncomponets/BottomTabMenu';
import VectorIcon from '../../../components/commoncomponets/VectoreIcons';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import {ScrollView} from 'react-native-virtualized-view';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchUsername} from '../../../routes/AuthUtils';
import {logout} from '../../../redux/action/GetUserDetailsAction';
import {
  Get_Address_Action,
  clearAddAddressAction,
} from '../../../redux/action/GetAdressAction';
import CommonLoader from '../../../components/commoncomponets/CommonLoader';
import {clearOrdersAction} from '../../../redux/action/GetOrderAction';
import {ClearCartAction} from '../../../redux';
import {CleanCartAction} from '../../../redux/action/GetCartAction';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { launchImageLibrary } from "react-native-image-picker";

const AccountTab = props => {
  const {navigation} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const AccountTabStyles = useMemo(() => AccountTabStyle(Colors), [Colors]);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisibleUpdate, setAlertVisibleUpdate] = useState(false);
  const [alertMessageUpdate, setAlertMessageUpdate] = useState('');
  const [refreshing, setRefreshing] = useState(false); // State for refresh control
  const {Add, loading} = useSelector(state => state.getAddressReducer) || {};
  const dispatch = useDispatch();
  let alertdata = {
    logout: t('Are_You_Sure_logout'),
  };
  let alertdataUpdate = {
    updateAlet: t('Update_SuccessFull_Label'),
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('User');
        if (storedData) {
          const data = JSON.parse(storedData);
          dispatch(Get_Address_Action(data.id));
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);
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
  const bookmarkscreen = () => {
    navigation.navigate(RouteName.ALL_BOOK_MARK_SCREEN);
  };
  const profileUpdate = () => {
    navigation.navigate(RouteName.HOME_TAB);
  };
  const PaymentScreen = () => {
    navigation.navigate(RouteName.HELP_SCREEN);
  };
  const SettingScreen = () => {
    navigation.navigate(RouteName.SETTTING_SCREEN);
  };
  const notificationscreen = () => {
    navigation.navigate(RouteName.NOTIFICATION_SCREEN);
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      const storedData = await AsyncStorage.getItem('User');
      if (storedData) {
        const data = JSON.parse(storedData);
        dispatch(Get_Address_Action(data.id));
      }
      await new Promise(resolve => setTimeout(resolve, 1000)); // 1-second delay
    } catch (error) {
      console.error('Error during refresh:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const setuserdata = [
    {
      id: 1,
      title: 'Your_Orders_Label',
      url: RouteName.YOUR_ORDER_SCREEN,
    },
    // {
    //     "id": 2,
    //     "title": "Feedback_&_Refunds_Label_1",
    //     "url": RouteName.RATING_SCREEN_SET,
    // },
    // {
    //     "id": 3,
    //     "title": "Help_Label",
    //     "url": RouteName.HELP_SCREEN,
    // }
  ];


  const [imgageUri, setimageUri] = useState();

  const pickImage = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    }

    launchImageLibrary(options, (response) => {
      if(response.didCancel){
        console.log('User cancelled image picker');
      }else if(response.errorCode){
        console.error('Image Picker Error:', response.errorMessage);
        Alert.alert('Error', response.errorMessage || "Image Selection Failed");
      }else{
        const uri = response.assets[0]?.uri;
        if(uri){
          setimageUri(uri);
        }
      }
    })
  }

  return (
    <View style={AccountTabStyles.minstyleviewphotograpgy}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgwhite} />
      <BottomTabMenu {...props} selected={2} />
      {loading ? (
        <CommonLoader />
      ) : Add.avatar_url && Add.billing ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={AccountTabStyles.contentContainerStyle}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          <KeyboardAvoidingView enabled>
            <View style={AccountTabStyles.minflexview}>
              <View style={AccountTabStyles.minviewsigninscreen}>
                <View style={AccountTabStyles.flexrowtwxtspace}>
                  <Text style={AccountTabStyles.persnaltext}>
                    {t('Personal_details_Label')}
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate(RouteName.EDIT_PROFILE_SCREEN)
                    }>
                    <Text style={AccountTabStyles.edittextset}>
                      {t('Edit_label')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={AccountTabStyles.useraccountwhitebox}>
                  <View style={AccountTabStyles.fleximageandtext}>
                    <TouchableOpacity onPress={pickImage}>
                      {/* {Add?.avatar_url ? (
                        <Image
                          style={AccountTabStyles.imagesetus}
                          resizeMode="contain"
                          // source={{uri: Add?.avatar_url}}
                          source={imgageUri ? {uri: imgageUri} : {uri: Add?.avatar_url}}
                        />
                      ) : (
                        <Image
                          style={AccountTabStyles.imagesetus}
                          resizeMode="contain"
                          source={images?.avatarLogo}
                        />
                      )} */}
                         <Image
                          style={AccountTabStyles.imagesetus}
                          resizeMode="contain"
                          // source={{uri: Add?.avatar_url}}
                          source={imgageUri ? {uri: imgageUri} : {uri: Add?.avatar_url}}
                        />

                    </TouchableOpacity>
                    {Add && (
                      <TouchableOpacity 
                        style={AccountTabStyles.setviewwidth}
                        onPress={() => navigation.navigate(RouteName.EDIT_PROFILE_SCREEN)
                        }>
                        <Text style={AccountTabStyles.sumanyatextset}>
                          {Add?.first_name?.charAt(0).toUpperCase() +
                            Add?.first_name?.slice(1)}{' '}
                          {Add?.last_name?.charAt(0).toUpperCase() +
                            Add?.last_name?.slice(1)}
                        </Text>
                        <Text style={AccountTabStyles.setgimailtext}>
                          {Add?.email}
                        </Text>
                        <Text style={AccountTabStyles.setgimailtextwo}>
                          {Add?.billing?.phone}
                        </Text>
                        <Text style={AccountTabStyles.addreshtext}>
                          {Add?.billing?.address_1} {Add?.billing?.address_2}{' '}
                          {Add?.billing?.city?.charAt(0).toUpperCase() +
                            Add?.billing?.city?.slice(1)}{' '}
                          {Add?.billing?.state?.charAt(0).toUpperCase() +
                            Add?.billing?.state?.slice(1)}{' '}
                          {Add?.billing?.postcode}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
                <View style={AccountTabStyles.flexrowsetbgcolor}>
                  <TouchableOpacity
                    onPress={() => bookmarkscreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="FontAwesome"
                          name="heart-o"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Wishlist_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => notificationscreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="Ionicons"
                          name="notifications-outline"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Notifications_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => SettingScreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="AntDesign"
                          name="setting"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Settings_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => PaymentScreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="Ionicons"
                          name="help-circle"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Help_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={setuserdata}
                  renderItem={({item, index}) => (
                    <AccountLinkFlat
                      item={item}
                      onPress={() => navigation.navigate(item.url)}
                    />
                  )}
                  keyExtractor={item => item.id}
                  numColumns={1}
                  style={AccountTabStyles.flatelistGrid}
                />
                <FlatList
                  data={setAccountuserdata}
                  renderItem={({item, index}) => (
                    <AccountSubLinkFun
                      item={item}
                      onPress={() => navigation.navigate(item.url)}
                    />
                  )}
                  keyExtractor={item => item.id}
                  numColumns={1}
                  style={AccountTabStyles.flatelistGrid}
                />
                <View style={AccountTabStyles.fourtextminview}>
                  {/* <TouchableOpacity onPress={() => navigation.navigate(RouteName.RATING_SCREEN_SET)}>
                  <Text style={AccountTabStyles.sendfeedbacktext}>{t("Send_Feedback_Label")}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}>
                  <Text style={AccountTabStyles.sendfeedbacktext}>{t("Report_Emergency_Label")}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}>
                  <Text style={AccountTabStyles.sendfeedbacktext}>{t("Rate_Play_Store_Label")}</Text>
                </TouchableOpacity> */}
                  {/* <TouchableOpacity onPress={() => {
                  setAlertVisible(true);
                  setAlertMessage(alertdata.logout);
                }}>
                  <Text style={AccountTabStyles.sendfeedbacktext}>{t("Log_Out_Label")}</Text>
                </TouchableOpacity> */}
                </View>
                {/* <TouchableOpacity style={AccountTabStyles.setbgwhiteabout}>
                <VectorIcon icon="Entypo" name="info-with-circle" size={SF(20)} color={Colors.dark_liver} />
                <Text style={AccountTabStyles.abouttextstyle}>{t("About_Label")}</Text>
              </TouchableOpacity> */}
                <View style={AccountTabStyles.setbuttonstyleview}>
                  {/* <Button onPress={() => {
                  setAlertVisibleUpdate(true);
                  setAlertMessageUpdate(alertdataUpdate.updateAlet);
                }} buttonTextStyle={AccountTabStyles.textstyleupdate} title={t("Update_Label")} /> */}
                  <Button
                    onPress={() => {
                      setAlertVisible(true);
                      setAlertMessage(alertdata.logout);
                    }}
                    buttonTextStyle={AccountTabStyles.textstyleupdate}
                    title={t('Log_Out')}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </ScrollView>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={AccountTabStyles.contentContainerStyle}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          <KeyboardAvoidingView enabled>
            <View style={AccountTabStyles.minflexview}>
              <View style={AccountTabStyles.minviewsigninscreen}>
                <View style={AccountTabStyles.flexrowtwxtspace}>
                  <Text style={AccountTabStyles.loginInfoText}>
                    Login to get exclusive offers
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.replace(RouteName.LOGIN_AND_REGISTRATION)
                    }>
                    <Text style={AccountTabStyles.loginButtonText}>Login</Text>
                  </TouchableOpacity>
                </View>
                <View style={AccountTabStyles.flexrowsetbgcolor}>
                  <TouchableOpacity
                    onPress={() => bookmarkscreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="FontAwesome"
                          name="heart-o"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Wishlist_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => notificationscreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="Ionicons"
                          name="notifications-outline"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Notifications_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => SettingScreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="AntDesign"
                          name="setting"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Settings_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => PaymentScreen()}
                    style={AccountTabStyles.setbgcolorwhite}>
                    <View>
                      <View style={AccountTabStyles.flexrowsettile}>
                        <VectorIcon
                          icon="Ionicons"
                          name="help-circle"
                          size={SF(20)}
                          color={Colors.theme_background}
                        />
                      </View>
                      <Text style={AccountTabStyles.bookmarktextstyle}>
                        {t('Help_Label')}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={setuserdata}
                  renderItem={({item, index}) => (
                    <AccountLinkFlat
                      item={item}
                      onPress={() => navigation.navigate(item.url)}
                    />
                  )}
                  keyExtractor={item => item.id}
                  numColumns={1}
                  style={AccountTabStyles.flatelistGrid}
                />
                <FlatList
                  data={setAccountuserdata}
                  renderItem={({item, index}) => (
                    <AccountSubLinkFun
                      item={item}
                      onPress={() => navigation.navigate(item.url)}
                    />
                  )}
                  keyExtractor={item => item.id}
                  numColumns={1}
                  style={AccountTabStyles.flatelistGrid}
                />
                <View style={AccountTabStyles.fourtextminview}></View>
                {/* <View style={AccountTabStyles.setbuttonstyleview}>
               
                <Button
                  onPress={() => {
                    setAlertVisible(true);
                    setAlertMessage(alertdata.logout);
                  }}
                  buttonTextStyle={AccountTabStyles.textstyleupdate}
                  title={t('Log_Out')}
                />
              </View> */}
              </View>
            </View>
          </KeyboardAvoidingView>
        </ScrollView>
      )}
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
        Lottiewidthstyle={AccountTabStyles.logoutStyel}
      />
      {/* <ConfirmationAlert
        message={alertMessageUpdate}
        modalVisible={alertVisibleUpdate}
        setModalVisible={setAlertVisibleUpdate}
        onPressCancel={() => setAlertVisible(!alertVisibleUpdate)}
        onPress={() => { setAlertVisibleUpdate(!alertVisibleUpdate), profileUpdate() }}
        buttonText={t("Ok")}
        animationIcon={true}
        source={images.loginsuccessful}
        Lottiewidthstyle={AccountTabStyles.successtyle}
        buttonminview={AccountTabStyles.centerBtn}
      /> */}
    </View>
  );
};
export default AccountTab;
