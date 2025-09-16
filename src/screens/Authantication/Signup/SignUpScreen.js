import React, { useState, useMemo, useEffect } from 'react';
import {
  Text,
  View,
  Image,
  Linking,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LoginScreenStyle } from '../../../styles';
import images from '../../../index';
import { SF, SH } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Create_User_Action } from '../../../redux/action/SignUpAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Get_Token_Action } from '../../../redux/action/GetTokenAction';
import { Google_User_Create_Action } from '../../../redux/action/GoogleUserCreateAction';
import Buttons from '../../../components/commoncomponets/Button';
import VectorIcon from '../../../components/commoncomponets/VectoreIcons';
import Input from '../../../components/commoncomponets/Input';
import ConfirmationAlert from '../../../components/commoncomponets/ConfirmationAlert';
import Spacing from '../../../components/commoncomponets/Spacing';
import { ScrollView } from 'react-native-virtualized-view';

const SignUpScreen = props => {
  const { t } = useTranslation();
  const { SignUpOnPress, LoginRedirect } = props;
  const { Colors } = useTheme();
  const LoginScreenStyles = useMemo(() => LoginScreenStyle(Colors), [Colors]);
  const { Signup, error } = useSelector(state => state.signUpReducer) || {};

  const [state, setState] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    username: '',
  });
  const [textInputpassword, setTextInputPassword] = useState('');
  const [textConInputpassword, setConTextInputPassword] = useState('');
  const [passwordVisibility, setPasswordVisibility] = useState(true);
  const [passwordConVisibility, setPasswordConVisibility] = useState(true);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('Sign Up Successful');
  const dispatch = useDispatch();

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      
      const { email, givenName, familyName } = userInfo?.data?.user || {};
      
      const postData = {
        email,
        first_name: givenName,
        last_name: familyName,
        username: givenName,
        password: givenName, 
      };
  
      const res = await dispatch(Google_User_Create_Action(postData));
      
      if (res && res.id) {
        await AsyncStorage.setItem('session', JSON.stringify(postData));
        
        const postData1 = {
          username: givenName,
          password: postData.password,
        };
        
        dispatch(Get_Token_Action(postData1));
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Login Error', error.message);
    }
  };

  const onoknutton = () => {
    SignUpOnPress();
  };

  const onChangeText = type => {
    if (type === 'TextInputPassword')
      setPasswordVisibility(!passwordVisibility);
    if (type === 'Conformpassword')
      setPasswordConVisibility(!passwordConVisibility);
  };

  const validateEmail = email => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const validateUsername = username => {
    const re = /^[a-zA-Z0-9_]{3,15}$/;
    return re.test(String(username));
  };

  const handleSignUp = async () => {
    const { first_name, last_name, email, username } = state;

    if (!first_name.trim()) {
      Alert.alert('', t('Please_enter_your_first_name'));
      return;
    }

    if (!last_name.trim()) {
      Alert.alert('', t('Please_enter_your_last_name'));
      return;
    }

    if (!username.trim()) {
      Alert.alert('', t('Please_enter_a_username'));
      return;
    }

    if (!validateUsername(username)) {
      Alert.alert('', t('Username_must_be_3_15_characters_and_contain_only_letters_numbers_or_underscores'));
      return;
    }

    if (!email.trim()) {
      Alert.alert('', t('Please_enter_your_email_address'));
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('', t('Please_enter_correct_email'));
      return;
    }

    if (!textInputpassword) {
      Alert.alert('', t('Please_enter_your_password'));
      return;
    }

    if (textInputpassword !== textConInputpassword) {
      Alert.alert('', t('Passwords_do_not_match'));
      return;
    }

    setState(prevState => ({ ...prevState, password: textInputpassword }));
    const postData = { ...state, password: textInputpassword };
    dispatch(Create_User_Action(postData));

    if (Signup && Signup.id) {
      setAlertVisible(true);
    }
    if (error) {
      Alert.alert('', t('User_already_registered_with_this_email'));
    }
  };

  return (
    <ScrollView style={LoginScreenStyles.tabminview}>
      <View style={[LoginScreenStyles.flexrowtwxtandgoogle, LoginScreenStyles.padH20]}>
        <View>
          <Text style={LoginScreenStyles.registertextstyle}>{t("Signup_Label")}</Text>
        </View>
        <View style={LoginScreenStyles.flexrowtwxtanimage}>
          <TouchableOpacity 
            style={LoginScreenStyles.gooleiconsetwhiteshadow} 
            onPress={handleGoogleSignIn}
            >
            <Image 
              style={LoginScreenStyles.googleimage} 
              resizeMode='cover' 
              source={images.Googleimg_set} 
            />
          </TouchableOpacity>
          <TouchableOpacity 
            style={LoginScreenStyles.gooleiconsetwhiteshadow} 
            onPress={() => Linking.openURL('https://www.facebook.com/login')}>
            <View 
            // style={LoginScreenStyles.facbookbgcolorset}
            >
              <VectorIcon icon="EvilIcons" name="sc-facebook" size={SF(30)} color={Colors.facebook_logo_color} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <Spacing />
      <View style={LoginScreenStyles.padH20}>
        <Input
          placeholder={t('First_Name')}
          value={state.first_name}
          onChangeText={text => setState({ ...state, first_name: text })}
          underlineColorAndroid="transparent"
          placeholderTextColor={Colors.sonic_silver}
        />
      </View>
      <Spacing />
      <View style={LoginScreenStyles.padH20}>
        <Input
          placeholder={t('Last_Name')}
          value={state.last_name}
          onChangeText={text => setState({ ...state, last_name: text })}
          underlineColorAndroid="transparent"
          placeholderTextColor={Colors.sonic_silver}
        />
      </View>
      <Spacing />
      <View style={LoginScreenStyles.padH20}>
        <Input
          placeholder={t('Username')}
          value={state.username}
          onChangeText={text => setState({ ...state, username: text })}
          underlineColorAndroid="transparent"
          placeholderTextColor={Colors.sonic_silver}
        />
      </View>
      <Spacing />
      <View style={LoginScreenStyles.padH20}>
        <Input
          placeholder={t('Email')}
          value={state.email}
          onChangeText={text => setState({ ...state, email: text })}
          placeholderTextColor={Colors.sonic_silver}
          maxLength={30}
          underlineColorAndroid="transparent"
        />
      </View>
      <Spacing />
      <View style={LoginScreenStyles.padH20}>
        <Input
          name="password"
          value={textInputpassword}
          placeholder={t('Password_Text')}
          autoCorrect={false}
          placeholderTextColor={Colors.gray_text_color}
          textContentType="newPassword"
          secureTextEntry={passwordVisibility}
          onChangeText={text => setTextInputPassword(text)}
          rightIcon={
            <TouchableOpacity onPress={() => onChangeText('TextInputPassword')}>
              <VectorIcon
                icon="Entypo"
                name={passwordVisibility ? 'eye-with-line' : 'eye'}
                size={SF(20)}
                style={LoginScreenStyles.passwordIcon}
              />
            </TouchableOpacity>
          }
        />
        <Spacing />
        <Input
          name="conformpassword"
          value={textConInputpassword}
          placeholder={t('Conform_Password')}
          autoCorrect={false}
          placeholderTextColor={Colors.gray_text_color}
          secureTextEntry={passwordConVisibility}
          onChangeText={text => setConTextInputPassword(text)}
          rightIcon={
            <TouchableOpacity onPress={() => onChangeText('Conformpassword')}>
              <VectorIcon
                icon="Entypo"
                name={passwordConVisibility ? 'eye-with-line' : 'eye'}
                size={SF(20)}
                style={LoginScreenStyles.passwordIcon}
              />
            </TouchableOpacity>
          }
        />
      </View>
      <Spacing space={SH(25)} />
      <View style={[LoginScreenStyles.flexrowbutton, LoginScreenStyles.padH20]}>
        <View style={LoginScreenStyles.setbuttonviestylesinup}>
          <Buttons title={t('Signup_Label')} onPress={handleSignUp} />
        </View>
        <TouchableOpacity
          style={LoginScreenStyles.allreadylogintext}
          onPress={LoginRedirect}>
          <Text style={LoginScreenStyles.settextstyle}>
            {t('Already_Member')}{' '}
            <Text style={LoginScreenStyles.logintext}>{t('Login_Text')}</Text>
          </Text>
        </TouchableOpacity>
      </View>
      <ConfirmationAlert
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPress={() => {
          setAlertVisible(!alertVisible), onoknutton();
        }}
        sButtonsText={t('ok_Label')}
        animationIcon={true}
        source={images.loginsuccessful}
        Lottiewidthstyle={LoginScreenStyles.logoutStyel}
        buttonminview={LoginScreenStyles.centerBtn}
      />
     
    </ScrollView>
  );
};

export default SignUpScreen;
