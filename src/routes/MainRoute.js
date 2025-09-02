import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import NetInfo from '@react-native-community/netinfo';
import { Colors } from '../utils';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import LoginRoutes from './LoginRoutes';
import RootNavigator from './RootNavigator';
import { useDispatch, useSelector } from 'react-redux';
import LoaderOverlay from '../components/commoncomponets/Loader';
import { FCMManager } from '../components/FCMManager';
import { Check_User_Action } from '../redux/action/CheckUserAction';
import { color_picker_set_action } from '../redux/action/CommonAction';

const MainRoute = () => {
  const { colorrdata } = useSelector(state => state.commonReducer) || {};
  const { TokenData } = useSelector(state => state.getTokenReducer) || {};
  const { isLoggedIn, UserData, loading } =
    useSelector(state => state.getUserDetailsReducer) || {};
  const dispatch = useDispatch();
  const MyTheme = {
    ...DefaultTheme,
    Colors: Colors,
  };
  const [colorValue, setColorValue] = useState(MyTheme);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    if (colorrdata !== '') {
      const updatedTheme = {
        ...DefaultTheme,
        Colors: {
          ...Colors,
          theme_background: colorrdata,
        },
      };
      setColorValue(updatedTheme);
    }
  }, [colorrdata]);

  useEffect(() => {
    dispatch(color_picker_set_action(Colors.theme_background));
  }, []);

  useEffect(() => {
    const storeData = async () => {
      if (isLoggedIn) {
        try {
          if (TokenData?.token) {
            // console.log(TokenData?.token)
            await AsyncStorage.setItem(
              'token',
              JSON.stringify(TokenData?.token),
            );
          }
          if (UserData) {
            await AsyncStorage.setItem('User', JSON.stringify(UserData));
          }
        } catch (error) {
          console.error('Error storing data:', error);
        }
      }
    };

    storeData();
  }, [isLoggedIn, TokenData, UserData]);

  // useEffect(() => {
  //   const unsubscribe = NetInfo.addEventListener(state => {
  //     setIsConnected(state.isConnected);
  //     if (!state.isConnected) {
  //       Alert.alert(
  //         'No Internet Connection',
  //         'Please check your internet connection.',
  //         [{text: 'OK'}],
  //       );
  //     }
  //   });

  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);
  FCMManager();

  if (!isConnected) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#000000',
        }}
      >
        <Text style={{ color: '#ffffff' }}>No Internet Connection</Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={colorValue}>
      {loading ? (
        <LoaderOverlay />
      ) : isLoggedIn ? (
        <RootNavigator />
      ) : (
        <LoginRoutes />
      )}
    </NavigationContainer>
  );
};

export default MainRoute;
