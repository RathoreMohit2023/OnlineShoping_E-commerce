import React, { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';
import images from '../../index';
import { Style } from '../../styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { RouteName } from '../../routes';
import { Lottie } from '../../components';
import { Colors } from '../../utils';
import { Check_User_Action } from '../../redux/action/CheckUserAction';
import { Setting_Action } from '../../redux/action/SettingAction';
import { Get_Token_Action } from '../../redux/action/GetTokenAction';
import LottieView from 'lottie-react-native';
import { color_picker_set_action } from '../../redux/action/CommonAction';

const SplashScreen = ({ navigation }) => {
  const [sessionFetched, setSessionFetched] = useState(false);
  const { colorrdata } = useSelector((state) => state.commonReducer) || {};
  const { CheckUser } = useSelector((state) => state.checkUserReducer) || {};
  const { error } = useSelector((state) => state.getTokenReducer) || {};

  const dispatch = useDispatch();
console.log('hellooooooooooooooooo');

  useEffect(() => {
        dispatch(color_picker_set_action(Colors.theme_background));
  }, []);
  useEffect(() => {
    dispatch(Setting_Action());
  }, []);

  useEffect(() => {
    const fetchAndNavigate = async () => {
      try {
        const loginDataString = await AsyncStorage.getItem('session');
        if (loginDataString) {
          const loginData = JSON.parse(loginDataString);
          if (loginData && loginData != undefined && !sessionFetched) {
            try {
              // console.log('checking.............');
              dispatch(Get_Token_Action(loginData));
            } catch (error) {
              console.error('Error getting token:', error);
              await AsyncStorage.removeItem('User');
              await AsyncStorage.removeItem('jwt_token');
              await AsyncStorage.removeItem('session'); 
              // console.log('User and session removed from AsyncStorage');
              navigation.navigate(RouteName.GET_STARTED_SCREEN);
            }
          }
        } else {
          navigation.navigate(RouteName.GET_STARTED_SCREEN);
        }
      } catch (error) {
        console.error('Error retrieving login data:', error);
        navigation.navigate(RouteName.GET_STARTED_SCREEN); 
      } finally {
        setSessionFetched(false); 
      }
    };

    fetchAndNavigate();
  }, [dispatch, navigation, sessionFetched]); 

  useEffect(() => {
    if (error) {
      if (error === 'Invalid Credentials') {
        // Display a specific error message to the user
      } 
      AsyncStorage.removeItem('User');
      AsyncStorage.removeItem('jwt_token');
      AsyncStorage.removeItem('session');
      navigation.navigate(RouteName.GET_STARTED_SCREEN);
    }
  }, [error]); // Dependency array includes 'error'

  return (
    <View style={Style.SplashMinView}>
      <StatusBar />
      <View style={Style.MinViewStyleSplash}>
        <LottieView source={images.Splash_Swiper} />
      </View>
    </View>
  );
};

export default SplashScreen;