import React, { useMemo } from "react";
import {View, Text, ScrollView, KeyboardAvoidingView, Image} from "react-native";
import { TrackOrderScreen } from "../../../styles";
import images from "../../../assets/images";
import { useTranslation } from 'react-i18next';
import { useNavigation, useTheme } from '@react-navigation/native';
import AppHeader from "../../../components/commoncomponets/AppHeader";
import Spacing from "../../../components/commoncomponets/Spacing";
import { RouteName } from "../../../routes";

const TrackOrderitem = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const TrackOrderitemStyle = useMemo(() => TrackOrderScreen(colors), [colors]);
  return (
    <View style={TrackOrderitemStyle.minstyleviewphotograpgy}>
      <Spacing />
      <AppHeader icon={true} headerTitle={t('Track Order')} onPress={() => navigation.navigate(RouteName.HOME_SCREEN)} />  
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={TrackOrderitemStyle.contentContainerStyle}
        keyboardShouldPersistTaps="handled"
      >
        <KeyboardAvoidingView enabled>
          <View style={TrackOrderitemStyle.minflexview}>
            <View style={TrackOrderitemStyle.minviewsigninscreen}>
              <View style={TrackOrderitemStyle.trackorderviewwhite}>
                <View style={TrackOrderitemStyle.setminViewflex}>
                  <View style={TrackOrderitemStyle.setimagewisdth}>
                    <Image style={TrackOrderitemStyle.imagesetus} resizeMode='cover' source={images.TrackOrderItemImg} />
                  </View>
                  <View style={TrackOrderitemStyle.setviewwoidth70}>
                    <Text style={TrackOrderitemStyle.settextcolor}>{t("product_Details_items_Label1")}</Text>
                    <Text style={[TrackOrderitemStyle.settextcolortwo]}>{t("Order_Arriving_Label")}</Text>
                  </View>
                </View>
              </View>
              <View style={TrackOrderitemStyle.trackorderscreenset}>
                <View style={TrackOrderitemStyle.dotviewmin}>
                  <View style={TrackOrderitemStyle.dotstyle}></View>
                  <View style={TrackOrderitemStyle.setline}></View>
                  <View style={TrackOrderitemStyle.dotstyle}></View>
                  <View style={TrackOrderitemStyle.setlinetwo}></View>
                  <View style={TrackOrderitemStyle.dotstyletwo}></View>
                  <View style={TrackOrderitemStyle.setlinetwo}></View>
                  <View style={TrackOrderitemStyle.dotstyletwo}></View>
                </View>
                <View>
                  <Text style={TrackOrderitemStyle.settextcolor}>{t("Order_Confirmed_Label")}</Text>
                  <Text style={[TrackOrderitemStyle.settextcolorthree]}>{t("Order_Date_Label")}</Text>
                  <View style={TrackOrderitemStyle.topspaceminview}>
                    <Text style={TrackOrderitemStyle.settextcolor}>{t("Shipped_Label")}</Text>
                    <Text style={TrackOrderitemStyle.settextcolorthree}>{t("Order_Date_Label2")}</Text>
                  </View>
                  <View style={TrackOrderitemStyle.topspaceminviewtwo}>
                    <Text style={TrackOrderitemStyle.settextcolor}>{t("Order_DisPatch_Label")}</Text>
                    <Text style={[TrackOrderitemStyle.settextcolorthree]}>{t("OrderDate_Label3")}</Text>
                  </View>
                  <View style={TrackOrderitemStyle.topspaceminviewthree}>
                    <Text style={TrackOrderitemStyle.settextcolor}>{t("Expected_Label")}</Text>
                    <Text style={[TrackOrderitemStyle.settextcolorthree]}>{t("OrderDate_Label4")}</Text>
                  </View>
                </View>
              </View>
            </View>  
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </View>
  )
}

export default TrackOrderitem;