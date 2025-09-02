import React, {useEffect, useState} from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {Colors, Fonts, SF} from '../utils';
import {Style} from '../styles';
import AppHeader from '../components/commoncomponets/AppHeader';
import {
  LoginRegistration,
  WelcomeScreen,
  LocationHomeOfficeScreen,
  ConfirmLocation,
  SearchPopularPeoduct,
  ProductItemList,
  ProductDetailesScreen,
  CreditCardScreen,
  PaymentSuccessFully,
  RatingScreen,
  EditLocationScreen,
  EditProfileScreen,
  SplashScreen,
  GetstartedSliderscreen,
  OtpVeryfyScreen,
  TrackOrderitem,
  CheckOutScreen,
  ForgotPassword,
  TranslationScreen,
  Filter,
  CartScreen,
  Offer,
  MyOrderTab,
} from '../screens';
import {RouteName, SideNavigator} from '../routes';
import {useSelector} from 'react-redux';
import AddNewAddress from '../screens/WelcomeAndLocationScreen/AddNewAddress';

const Stack = createStackNavigator();

const RootNavigator = props => {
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

  const HeaderArray = {
    headerShown: true,
    headerStyle: Style.headerForRootNavigatorStyle,
    headerShadowVisible: false,
  };

  const HeadrTitleArray = {
    headerTitleStyle: {
      fontSize: SF(20),
      color: Colors.theme_background,
    },
  };

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={RouteName.HOME_SCREEN} component={SideNavigator} />

      <Stack.Screen
        name={RouteName.POPULAR_SCREEN}
        component={SearchPopularPeoduct}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              LeftIconStyle={Style.LeftIconStyle}
              Iconname={false}
              {...props}
              headerTitle={'Search_Text'}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}
      />
      <Stack.Screen
        name={RouteName.LOGIN_AND_REGISTRATION}
        component={LoginRegistration}
      />
      <Stack.Screen
        name={RouteName.PRODUCT_LIST_ITEM}
        component={ProductItemList}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              LeftIconStyle={Style.LeftIconStyle}
              {...props}
              headerTitle={'Product_List'}
              onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}
              Iconname={false}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}
      />
      <Stack.Screen
        name={RouteName.PRODUCT_DETAILS_SCREEN}
        component={ProductDetailesScreen}
      />

      <Stack.Screen name={RouteName.WELCOME_SCREEN} component={WelcomeScreen} />
      <Stack.Screen
        name={RouteName.LOCATION_HOME_OFFICE_SCREEN}
        component={LocationHomeOfficeScreen}
      />
      <Stack.Screen
        name={RouteName.CONFORMLOCATION_SET}
        component={ConfirmLocation}
      />

      <Stack.Screen
        name={RouteName.OTP_VERIFY_SCREEN}
        component={OtpVeryfyScreen}
      />

      <Stack.Screen
        name={RouteName.ORDER_TAB_SCREEN}
        component={TrackOrderitem}
      />

      <Stack.Screen name={RouteName.CHECK_OUT} component={CheckOutScreen} />

      <Stack.Screen
        name={RouteName.CREDIT_CARD_SCREEN_SET}
        component={CreditCardScreen}
      />
      <Stack.Screen
        name={RouteName.PAYMENT_SUCCESSFULLY}
        component={PaymentSuccessFully}
      />
      <Stack.Screen
        name={RouteName.RATING_SCREEN_SET}
        component={RatingScreen}
      />

      <Stack.Screen
        name={RouteName.EDIT_LOCATION_SCREEN}
        component={EditLocationScreen}
      />
      <Stack.Screen
        name={RouteName.ADD_NEW_ADDRESS}
        component={AddNewAddress}
      />

      <Stack.Screen
        name={RouteName.EDIT_PROFILE_SCREEN}
        component={EditProfileScreen}
        
      />

      <Stack.Screen
        name={RouteName.FORGET_PASSWORD_SCREEN}
        component={ForgotPassword}
      />
      <Stack.Screen
        name={RouteName.TRANSLATION_SCREEN}
        component={TranslationScreen}
      />
      <Stack.Screen
        name={RouteName.FILTER_SCREEN}
        component={Filter}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              {...props}
              headerTitle={'Filter_Label'}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}
      />
       <Stack.Screen
        name={RouteName.CART_TAB}
        component={CartScreen}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              LeftIconStyle={Style.LeftIconStyle}
              {...props}
              headerTitle={'Cart Screen'}
              onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}
              Iconname={false}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}
      />
      <Stack.Screen
        name={RouteName.OFFERS_TAB}
        component={Offer}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              LeftIconStyle={Style.LeftIconStyle}
              {...props}
              headerTitle={'Offer Screen'}
              onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}
              Iconname={false}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}
      />

      <Stack.Screen 
        name={RouteName.YOUR_ORDER_SCREEN}
        component={MyOrderTab}
        options={{
          headerTitle: props => (
            <AppHeader
              rightView={Style.RemoveBgForStyle}
              LeftIconStyle={Style.LeftIconStyle}
              {...props}
              headerTitle={'My Orders'}
              onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}
              Iconname={false}
            />
          ),
          ...HeadrTitleArray,
          headerTintColor: Colors.theme_background,
          ...HeaderArray,
        }}

      />
    </Stack.Navigator>
  );
};
export default RootNavigator;
