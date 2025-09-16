import React, { useState, useMemo, useEffect } from 'react';
import { Text, View, TouchableOpacity, Alert } from 'react-native';
import { LoginScreenStyle } from '../../../styles';
import { RouteName } from '../../../routes';
import { Colors, SF, SH } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Get_Token_Action } from '../../../redux/action/GetTokenAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import images from '../../../assets/images';
import Input from '../../../components/commoncomponets/Input'
import VectorIcon from '../../../components/commoncomponets/VectoreIcons';
import Buttons from '../../../components/commoncomponets/Button';
import ConfirmationAlert from '../../../components/commoncomponets/ConfirmationAlert';
import Spacing from '../../../components/commoncomponets/Spacing';
// import { Get_All_Customer_Action } from '../../../redux/action/GetAllCustomerAction';

const LoginScreen = props => {
  const [alertVisible2, setAlertVisible2] = useState(false);
  const [alertMessage2, setAlertMessage2] = useState('');
  const { onPress } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const LoginScreenStyles = useMemo(() => LoginScreenStyle(Colors), [Colors]);
  const [textInputName, setTextInputName] = useState('');
  const [textInputPassword, setTextInputPassword] = useState('');
  const [passwordVisibility, setPasswordVisibility] = useState(true);
  const { TokenData } = useSelector(state => state.getTokenReducer) || {};
  const { isLoggedIn, UserData } = useSelector(state => state.getUserDetailsReducer) || {};
  const dispatch = useDispatch();
  const navigation = useNavigation();
  useEffect(() => {
    if (isLoggedIn) {
      navigation.navigate(RouteName.HOME_SCREEN)
    } 
  }, [isLoggedIn])

  // useEffect(()=>{
  //   dispatch(Get_All_Customer_Action());
  // },[])

  const handleLogin = async () => {
    if (textInputName && textInputPassword) {
      const postData = {
        username: textInputName,
        password: textInputPassword,
      };
      
      try {
        await AsyncStorage.setItem('session', JSON.stringify(postData));
        // console.log("session stored")
        dispatch(Get_Token_Action(postData));
      } catch (error) {
        console.error('Failed to save session data to AsyncStorage', error);
      }
    } else {
      setAlertMessage2(t('Please_enter_correct_login_credentials'))
      setAlertVisible2(true)
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisibility(!passwordVisibility);
  };

  const handleSkip = async() => {
    // Navigate to the home screen or any other desired screen
    await AsyncStorage.removeItem('User');
    await AsyncStorage.removeItem('jwt_token');
    await AsyncStorage.removeItem('session');
    await AsyncStorage.removeItem('token');
    navigation.replace(RouteName.HOME);
    
  };

  return (
    <View>
      <View style={LoginScreenStyles.paddingbottom}>
        <Text style={LoginScreenStyles.bordersetactive}></Text>
        <View style={LoginScreenStyles.tabminview}>
          <Spacing />
          <View style={LoginScreenStyles.padH20}>
            <Input
              placeholder={t('Username')}
              value={textInputName}
              onChangeText={setTextInputName}
              underlineColorAndroid="transparent"
              placeholderTextColor={Colors.sonic_silver}
            />
          </View>
          <Spacing space={SH(15)} />
          <View style={LoginScreenStyles.padH20}>
            <Input
              name="password"
              value={textInputPassword}
              placeholder={t('Password_Text')}
              autoCapitalize="none"
              autoCorrect={false}
              placeholderTextColor={Colors.gray_text_color}
              textContentType="newPassword"
              secureTextEntry={passwordVisibility}
              enablesReturnKeyAutomatically
              onChangeText={setTextInputPassword}
              rightIcon={
                <TouchableOpacity onPress={togglePasswordVisibility}>
                  <VectorIcon
                    icon="Entypo"
                    name={passwordVisibility ? 'eye-with-line' : 'eye'}
                    size={SF(20)}
                    style={LoginScreenStyles.passwordIcon}
                  />
                </TouchableOpacity>
              }
            />
          </View>
          <Spacing space={SH(15)} />
          <View style={LoginScreenStyles.padH20}>
            <TouchableOpacity onPress={()=> navigation.navigate(RouteName.FORGET_PASSWORD_SCREEN)}>
              <Text style={LoginScreenStyles.textstyle}>
                {t('Forgot_password_Label')}
              </Text>
            </TouchableOpacity>
            <View style={LoginScreenStyles.buttonview}>
              <Buttons
                title={t('Login_Text')}
                onPress={handleLogin}
                buttonTextStyle={LoginScreenStyles.buttonTextStyle}
              />
            </View>
            <View style={LoginScreenStyles.buttonview}>
              <Buttons
                title={t('Continue_Without_Login')}
                onPress={handleSkip}
                buttonTextStyle={LoginScreenStyles.buttonTextStyle}
              />
            </View>
          </View>
        </View>
      </View>
      <ConfirmationAlert
        message={alertMessage2}
        modalVisible={alertVisible2}
        setModalVisible={setAlertVisible2}
        onPressCancel={() => setAlertVisible2(!alertVisible2)}
        onPress={() => {
          setAlertVisible2(!alertVisible2);
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Ok')}
        animationIcon={true}
        source={images.CancelAnimation}
      />
    </View>
  );
};

export default LoginScreen;