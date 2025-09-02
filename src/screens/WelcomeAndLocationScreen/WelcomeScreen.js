import React, { useEffect, useMemo } from "react";
import { Text, View, Image, ScrollView, KeyboardAvoidingView, StatusBar, TouchableOpacity, } from "react-native";
import { WelcomeSumnayaStyle } from '../../styles';
import images from '../../index';
import { Button, VectoreIcons } from '../../components';
import { RouteName } from '../../routes';
import { Colors, SF } from '../../utils';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useDispatch } from "react-redux";
import { Get_Product_Action } from "../../redux/action/GetProductAction";
import { Get_Category_Action } from "../../redux/action/GetCategoryAction";
import { Create_Order_Action } from "../../redux/action/CreateOrderAction";
import { Get_Address_Action } from "../../redux/action/GetAdressAction";

// const postData = {
//   line_items: [
//     {
//       product_id: 5440,
//       quantity: 2
//     }
//   ],
//   customer_id: 13,
//   billing: {
//     first_name: "John",
//     last_name: "Doe",
//     address_1: "123 Main St",
//     city: "Anytown",
//     state: "CA",
//     postcode: "12345",
//     country: "US"
//   },
//   shipping: {
//     first_name: "John",
//     last_name: "Doe",
//     address_1: "123 Main St",
//     city: "Anytown",
//     state: "CA",
//     postcode: "12345",
//     country: "US"
//   }
// };

const WelcomeScreen = (props) => {
  const { navigation } = props;
  const dispatch = useDispatch()
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const WelcomeSumnayaStyles = useMemo(() => WelcomeSumnayaStyle(Colors), [Colors]);

  const Homescreendiraction = () => {
    navigation.replace(RouteName.HOME_SCREEN);
  }
   useEffect(()=>{
    dispatch(Get_Product_Action());
    dispatch(Get_Category_Action());
    // dispatch(Create_Order_Action(postData));
   },[])
  return (
    <View style={WelcomeSumnayaStyles.minstyleviewphotograpgy}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.theme_background} />
      <View>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={WelcomeSumnayaStyles.contentContainerStyle}
          showsVerticalScrollIndicator={false}
          >
          <KeyboardAvoidingView enabled>
            <View style={WelcomeSumnayaStyles.minflexview}>
              <View style={WelcomeSumnayaStyles.minviewsigninscreen}>
                <View style={WelcomeSumnayaStyles.smallimagcenter}>
                  <View style={WelcomeSumnayaStyles.imagsetview}>
                    <Image style={WelcomeSumnayaStyles.imagesetus} source={images.WlcomeAppLogo} />
                  </View>
                </View>
                <View style={WelcomeSumnayaStyles.textcenterview}>
                  <Text style={WelcomeSumnayaStyles.longtitlestyle}>
                    {t("Welcome_Label")}
                  </Text>                  
                </View>
                <View style={WelcomeSumnayaStyles.textcenterviewlongtext}>
                  <Text style={WelcomeSumnayaStyles.longtitlestyletwo}>
                    {t("Welcome_Text_Label")}
                  </Text>
                </View>
                <View style={WelcomeSumnayaStyles.setbottomviewwidth}>
                  <Text style={WelcomeSumnayaStyles.sllectlocationscreen}>{t("SELECT_LOCATION_Label")}</Text>
                  <Button title={t("Locate_Me_Label")}
                    onPress={() => navigation.navigate(RouteName.LOCATION_HOME_OFFICE_SCREEN)}
                    icon={<VectoreIcons icon="AntDesign" name="search1" color={Colors.theme_background} size={SF(20)} />}
                    buttonStyle={WelcomeSumnayaStyles.buttonsearchstyle}
                    buttonTextStyle={WelcomeSumnayaStyles.locateMeBtnStyle}
                  />
                  <Button title={t("Provide_Delivery_Location_Label")}
                    onPress={() => navigation.navigate(RouteName.CONFORMLOCATION_SET)}
                    icon={<VectoreIcons icon="FontAwesome5" name="search-location" color={Colors.theme_background} size={SF(20)} />}
                    buttonStyle={WelcomeSumnayaStyles.buttonsearchstyle}
                    buttonTextStyle={WelcomeSumnayaStyles.provideDeliveryBtnStyle}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </ScrollView>
        <TouchableOpacity onPress={() => Homescreendiraction()} style={WelcomeSumnayaStyles.settextstyle}>
          <View style={WelcomeSumnayaStyles.setbgcolorviewtwoview}>
            <Text style={WelcomeSumnayaStyles.textstyle}>
              <VectoreIcons icon="" name="chevrons-right" size={SF(27)} color={Colors.anti_flash_white} />
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>

  );
};

export default WelcomeScreen;
