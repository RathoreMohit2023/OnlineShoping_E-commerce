import React, { useState, useMemo, useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { LoginScreenStyle } from '../../styles';
import { SH } from '../../utils';
import Spacing from '../../components/commoncomponets/Spacing';
import ConfirmationAlert from '../../components/commoncomponets/ConfirmationAlert';
import Buttons from '../../components/commoncomponets/Button';
import Input from '../../components/commoncomponets/Input';
import Container from '../../components/commoncomponets/Container';
import AppHeader from '../../components/commoncomponets/AppHeader';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import images from '../../index';
import { useDispatch, useSelector } from 'react-redux';
import { Post_Address_Action } from '../../redux/action/CreateAddressAction';
import { Get_Address_Action } from '../../redux/action/GetAdressAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteName } from '../../routes';

const EditProfileScreen = props => {
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const { navigation } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const LoginScreenStyles = useMemo(() => LoginScreenStyle(Colors), [Colors]);
  const { Add } = useSelector(state => state.getAddressReducer) || {};
  const dispatch = useDispatch();
  // State to hold user data
  const [userData, setUserData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    postcode: '',
    country: '',
  });

  useEffect(() => {
    if (Add) {
      setUserData({
        username: Add?.username,
        firstName: Add?.first_name,
        lastName: Add?.last_name,
        email: Add?.email,
        phoneNumber: Add?.billing?.phone,
        address1: Add?.billing?.address_1,
        address2: Add?.billing?.address_2,
        city: Add?.billing?.city,
        state: Add?.billing?.state,
        postcode: Add?.billing?.postcode,
        country: Add?.billing?.country,
      });
    }
  }, [Add]);

  const capitalizeFirstLetter = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const handleInputChange = (field, value) => {
    if (field === 'firstName' || field === 'lastName') {
      value = capitalizeFirstLetter(value);
    }
    setUserData({ ...userData, [field]: value });
  };

  const handleUpdatePress = async () => {
    const data = {
      email: userData.email,
      first_name: userData.firstName,
      last_name: userData.lastName,
      username: userData.username,
      billing: {
        first_name: userData.firstName,
        last_name: userData.lastName,
        address_1: userData.address1,
        address_2: userData.address2,
        city: userData.city,
        state: userData.state,
        postcode: userData.postcode,
        country: userData.country,
        email: userData.email,
        phone: userData.phoneNumber,
      },
      shipping: {
        first_name: userData.firstName,
        last_name: userData.lastName,
        address_1: userData.address1,
        address_2: userData.address2,
        city: userData.city,
        state: userData.state,
        postcode: userData.postcode,
        country: userData.country,
        phone: userData.phoneNumber,
      },
    };

    dispatch(Post_Address_Action(data));
   
    setAlertVisible(true);
    setAlertMessage('Profile Updated');
  };
  const onoknutton = async () => {
    const storedData = await AsyncStorage.getItem('User');
    const stringID = JSON.parse(storedData);
    const id = stringID.id;
    dispatch(Get_Address_Action(id));
    navigation.goBack();
  };

  return (
    <Container backgroundColor={Colors.anti_flash_white}>
      <AppHeader
        Iconname={true}
        headerTitle={t('Edit_Profile')}
        onPress={() => navigation.goBack()}
      />
      <ScrollView showsVerticalScrollIndicator={false} style={LoginScreenStyles.tabminview}>
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Username")}</Text>
          <Input
            placeholder={t('Username')}
            value={userData.username}
            onChangeText={text => handleInputChange('username', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("First_Name")}</Text>
          <Input
            placeholder={t('First_Name')}
            value={userData.firstName.charAt(0).toUpperCase() + userData.firstName.slice(1)}
            onChangeText={text => handleInputChange('firstName', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Last_Name")}</Text>
          <Input
            placeholder={t('Last_Name')}
            value={userData.lastName.charAt(0).toUpperCase() + userData.lastName.slice(1)}
            onChangeText={text => handleInputChange('lastName', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Email")}</Text>
          <Input
            placeholder={t('Email')}
            autoCorrect={false}
            value={userData.email}
            onChangeText={text => handleInputChange('email', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Mobile")}</Text>
          <Input
            placeholder={t('Mobile')}
            keyboardType="numeric"
            value={userData.phoneNumber}
            onChangeText={text => handleInputChange('phoneNumber', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Address_line_1")}</Text>
          <Input
            placeholder={t('Address_line_1')}
            value={userData.address1}
            onChangeText={text => handleInputChange('address1', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Address_line_2")}</Text>
          <Input
            placeholder={t('Address_line_2')}
            value={userData.address2}
            onChangeText={text => handleInputChange('address2', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("City")}</Text>
          <Input
            placeholder={t('City')}
            value={userData.city.charAt(0).toUpperCase() + userData.city.slice(1)}
            onChangeText={text => handleInputChange('city', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("State")}</Text>
          <Input
            placeholder={t('State')}
            value={userData.state.charAt(0).toUpperCase() + userData.state.slice(1)}
            onChangeText={text => handleInputChange('state', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Post_Code")}</Text>
          <Input
            placeholder={t('Post_Code')}
            value={userData.postcode}
            onChangeText={text => handleInputChange('postcode', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(10)} />
        <View style={LoginScreenStyles.padH20}>
          <Text style={LoginScreenStyles.labelStyle}>{t("Country")}</Text>
          <Input
            placeholder={t('Country')}
            value={userData.country.charAt(0).toUpperCase() + userData.country.slice(1)}
            onChangeText={text => handleInputChange('country', text)}
            inputStyle={LoginScreenStyles.inputTextStyle}
          />
        </View>
        <Spacing space={SH(25)} />
        <View style={LoginScreenStyles.padH20}>
          <Buttons title={t('Update_Label')} onPress={handleUpdatePress} />
        </View>
        <Spacing space={SH(50)} />
      </ScrollView>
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
        Lottiewidthstyle={LoginScreenStyles.logoutStyel}
      />
    </Container>
  );
};

export default EditProfileScreen;