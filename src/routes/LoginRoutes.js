import React, {useEffect, useState} from 'react';
import { DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {Colors} from '../utils';
import {
  LoginRegistration,
  SplashScreen,
  GetstartedSliderscreen,
  TranslationScreen,
  ForgotPassword,
} from '../screens';
import {RootNavigator, RouteName} from '../routes';
import {useSelector} from 'react-redux';

const Stack = createStackNavigator();

const LoginRoutes = props => {
  const {colorrdata} = useSelector(state => state.commonReducer) || {};
  const MyTheme = {
    ...DefaultTheme,
    Colors: Colors,
  };
  const [colorValue, setColorValue] = useState(MyTheme);
  useEffect(() => {
    if (Colors.length != 0 && colorrdata != '') {
      Colors.theme_background = colorrdata;
      const MyThemeNew = {
        ...DefaultTheme,
        Colors: Colors,
      };
      setColorValue(MyThemeNew);
    }
  }, [colorrdata, Colors]);

  return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name={RouteName.SPLASH_SCREEN} component={SplashScreen} />
        <Stack.Screen
          name={RouteName.GET_STARTED_SCREEN}
          component={GetstartedSliderscreen}
        />
        <Stack.Screen
          name={RouteName.LOGIN_AND_REGISTRATION}
          component={LoginRegistration}
        />
        <Stack.Screen name={RouteName.TRANSLATION_SCREEN} component={TranslationScreen}/>
     
        <Stack.Screen name={RouteName.HOME} component={RootNavigator} />
        <Stack.Screen
        name={RouteName.FORGET_PASSWORD_SCREEN}
        component={ForgotPassword}
      />

      </Stack.Navigator>
  );
};
export default LoginRoutes;
