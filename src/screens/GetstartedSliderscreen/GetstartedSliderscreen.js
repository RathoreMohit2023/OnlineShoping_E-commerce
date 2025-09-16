import React, { useMemo } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { GetstartedSliderStyle } from '../../styles';
import { RouteName } from '../../routes';
import { SH } from '../../utils';
import { useTranslation } from "react-i18next";
import { useTheme } from '@react-navigation/native';
import images from '../../assets/images';
import LottieView from 'lottie-react-native';
import Buttons from '../../components/commoncomponets/Button';

const GetstartedSliderscreen = (props) => {
  const { navigation } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const GetstartedSliderStyles = useMemo(() => GetstartedSliderStyle(Colors), [Colors]);

  const sliderData = [
    {
      key: 's1',
      longtitle: "Longtitle_Label_1",
      animation: images.swiper_1,
      description: "Description_Label_1"
    },
    {
      key: 's2',
      longtitle: "Longtitle_Label_2",
      animation: images.swiper_2,
      description: "Description_Label_2"
    },
    {
      key: 's3',
      longtitle: "Longtitle_Label_3",
      animation: images.swiper_3,
      description: "Description_Label_3"
    },

  ];


  const RenderItem = ({ item }) => {
    return (
      <View>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={GetstartedSliderStyles.ScrollViewStyle}
          showsVerticalScrollIndicator={false}
          >
          <View>
            <View style={GetstartedSliderStyles.AnimationViewStyle}>
              <LottieView
                source={item.animation}
                autoPlay={true}
                loop={true}
                style={GetstartedSliderStyles.LottieViewStyle}
              />
            </View>
          </View>
        </ScrollView>
        <Text style={GetstartedSliderStyles.TitleStyles}>
          {t(item.longtitle)}
        </Text>
        <Text style={GetstartedSliderStyles.Textstyle}>
          {t(item.description)}
        </Text>
      </View>
    );
  };
  const _renderDoneButton = () => {
    return (
      <View style={GetstartedSliderStyles.ButtonCircle}>
        <Buttons
          title={t("Get_Started")}
          buttonStyle={GetstartedSliderStyles.buttonStyles}
          onPress={
            () => navigation.navigate(RouteName.TRANSLATION_SCREEN)
          }
        />
      </View>
    );
  };
  const _renderNextButton = () => {
    return (
      <View style={GetstartedSliderStyles.BgButtonView}>
        {/* <Spacing space={SH(12)} /> */}
        <Text style={GetstartedSliderStyles.NextTextStyle}>{t("Next_Text")}</Text>
      </View>
    );
  };
  const _renderSkipButton = () => {
    return (
      <View style={GetstartedSliderStyles.BgButtonView}>
          {/* <Spacing space={SH(12)} /> */}
        <TouchableOpacity onPress={() => navigation.navigate(RouteName.TRANSLATION_SCREEN)}>
          <Text style={GetstartedSliderStyles.NextTextStyle}>{t("Skip_Text")}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <>
      <StatusBar backgroundColor={Colors.bgwhite} barStyle={'dark-content'} />
      <AppIntroSlider
        data={sliderData}
        renderItem={RenderItem}
        renderNextButton={_renderNextButton}
        renderSkipButton={_renderSkipButton}
        renderDoneButton={_renderDoneButton}
        showSkipButton={true}
        activeDotStyle={GetstartedSliderStyles.ActiveDotStyles}
        dotStyle={GetstartedSliderStyles.DotSwiperStyle}
      />
    </>
  );
};
export default GetstartedSliderscreen;