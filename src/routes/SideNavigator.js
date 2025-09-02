import React from 'react';
import { RouteName } from '../routes';
import { View, TouchableOpacity } from 'react-native';
import VectorIcon from '../components/commoncomponets/VectoreIcons';
import { Colors, SH, SF } from '../utils';
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomSidebarMenu from '../components/commoncomponets/CustomSidebarMenu';
import { useTranslation } from "react-i18next";
import ColorPicker from '../components/commoncomponets/ColorPicker'
import AppHeader from '../components/commoncomponets/AppHeader';
// import { TabNavigator } from '../routes';
import {
  AllBookMarkScreen, HelpScreen, SettingScreen, NotificationScreen, PaymentScreen, RatingScreen, Offer, ChatScreen, HomeTab, MyOrderTab, CartTab, AccountTab, CartScreen
} from '../screens';
import { Style } from '../styles';

const SideNavigator = (props) => {
  const Stack = createNativeStackNavigator();
  const Drawer = createDrawerNavigator();
  const { t } = useTranslation();
  const { navigation } = props;
  const HeaderArray = {
    headerShown: true,
    headerTintColor: Colors.theme_background,
    headerShadowVisible: false,
    headerStyle: Style.headerStyle,
  };

  return (
    <>
      <Drawer.Navigator drawerContent={(props) => <CustomSidebarMenu {...props} />} screenOptions={{
        headerShown: false,
      }}>
        {/* <Stack.Screen name={RouteName.HOME_SCREEN} component={TabNavigator} /> */}
        <Drawer.Screen
          name={RouteName.HOME} component={HomeTab}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Home_Label")} Iconname={false}/>,
            ...HeaderArray,
            headerRight: () => (
              <View style={Style.flexRowAlcen}>
                <TouchableOpacity style={Style.searchIconStyle} onPress={() => navigation.navigate(RouteName.POPULAR_SCREEN)}>
                  <VectorIcon icon="FontAwesome" name="search" size={SF(22)} color={Colors.theme_background} />
                </TouchableOpacity>
                <ColorPicker />
              </View>
            ),
          }}
        />
        <Drawer.Screen
          name={RouteName.YOUR_ORDER_SCREEN} component={MyOrderTab}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("My_Orders_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.CART_TAB} component={CartScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Cart_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.ACCOUNT_TAB_SET} component={AccountTab}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Account_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.ALL_BOOK_MARK_SCREEN} component={AllBookMarkScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Wishlist")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.HELP_SCREEN} component={HelpScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Help_Text")}Iconname={false}/>,
            ...HeaderArray,
          }}
        />

        <Drawer.Screen
          name={RouteName.NOTIFICATION_SCREEN} component={NotificationScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Notifications_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.SETTTING_SCREEN} component={SettingScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("All_Settings")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />

        <Drawer.Screen
          name={RouteName.PAYMENT_SCREEN} component={PaymentScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Payments_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />
        <Drawer.Screen
          name={RouteName.RATING_SCREEN_SET} component={RatingScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Rating_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />

        <Drawer.Screen
          name={RouteName.OFFERS_TAB} component={Offer}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Offers_Label")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />

        <Drawer.Screen
          name={RouteName.CHAT_SCREEN} component={ChatScreen}
          options={{
            headerTitle: (props) => <AppHeader rightView={Style.RemoveBgColor} {...props} headerTitle={t("Chat_Text")} Iconname={false}/>,
            ...HeaderArray,
          }}
        />




      </Drawer.Navigator>
    </>
  );
}
export default SideNavigator;