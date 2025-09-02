import {SF, SH, SW, Fonts, Colors, Strings, widthPercent} from '../../utils';
import {StyleSheet, Dimensions, Platform} from 'react-native';

export default HelpScreenStyle = Colors =>
  StyleSheet.create({
    contentContainerStyle: {
      width: '100%',
      height: 'auto',
    },
    minstyleviewphotograpgy: {
      flexDirection: 'row',
      justifyContent: 'center',
      // alignItems: 'center',
      height: '100%',
      width: '100%',
    },
    keybordtopviewstyle: {
      height: '100%',
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    minviewsigninscreen: {
      width: '90%',
      height: '100%',
      marginHorizontal: '5%',
    },
    minflexview: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      paddingBottom: SH(200),
      paddingTop: SH(5),
    },
    settextinputwidth: {
      backgroundColor: Colors.bgwhite,
      borderRadius: SW(7),
      paddingBottom: SH(100),
      paddingLeft: SW(10),
      paddingRight: SW(10),
      color: Colors.gray_text_color,
      fontFamily: Fonts.Metropolis_Medium,
    },
    settextinputtext: {
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.gray_text_color,
      fontSize: SF(16),
      lineHeight: SH(20),
      marginTop: SH(20),
    },
    setbuttonstyle: {
      position: 'absolute',
      bottom: SH(10),
      width: '100%',
      paddingHorizontal: SH(20),
      paddingBottom: SH(5),
    },
    btnTextStyle: {
      color: Colors.white_text_color,
    },
    inputUnderLine: {
      paddingBottom: SH(10),
      backgroundColor: Colors.bgwhite,
    },
    containerStyle: {
      minHeight: SH(130),
      backgroundColor: Colors.bgwhite,
    },
    centerBtn: {
      justifyContent: 'center',
    },
    infoContainer: {
      alignItems: 'center',
      marginTop: 20,
    },
    webName: {
      fontSize: 20,
      fontWeight: 'bold',
      color: Colors.black_text_color,
    },
    logo: {
      width: 150,
      height: 150,
      resizeMode: 'contain',
    },
    address: {
      fontSize: 14,
      color: Colors.text_color,
      marginVertical: 10,
      textAlign: 'center',
    },
    copyright: {
      fontSize: 12,
      color: Colors.text_color,
      marginVertical: 5,
      textAlign: 'center',
    },
    email: {
      fontSize: 14,
      color: Colors.btn_close_bgcolor,
      marginVertical: 5,
      textAlign: 'center',
    },
    socialIcons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '50%',
      marginTop: 10,
    },
    emailContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      paddingHorizontal: 10,
      paddingVertical : 5,
      borderRadius: 5,
      borderColor : Colors.border_color
    },
  });
