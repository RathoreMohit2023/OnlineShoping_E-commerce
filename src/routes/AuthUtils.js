// utils/authUtils.js (or any appropriate file)
import AsyncStorage from '@react-native-async-storage/async-storage';
import RouteName from './RouteName';

export const fetchUsername = async (navigation) => {
  try {
    // console.log('hello')
    const loginDataString = await AsyncStorage.getItem('User');
    if (loginDataString) {
      const loginData = JSON.parse(loginDataString);
      // console.log(loginData.id != "" && loginData.id != undefined, loginData.id)
      if (loginData.id != "" && loginData.id != undefined) {
        navigation.navigate(RouteName.HOME);
      } else {
        navigation.navigate(RouteName.GET_STARTED_SCREEN);
      }
    } else {
      // Handle case where LoginData is not found in AsyncStorage
    //   console.log('No login data found');
      navigation.navigate(RouteName.GET_STARTED_SCREEN);
    }
  } catch (error) {
    console.error('Error retrieving login data:', error);
  }
};
