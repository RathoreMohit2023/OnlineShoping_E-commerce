import {StyleSheet} from 'react-native';
import {SF, SH, SW, Fonts, Colors} from '../../utils';

export default CartTabStyle = Colors =>
  StyleSheet.create({
    contentContainerStyle: {
     flex : 1,
    },
    minstyleviewphotograpgy: {
      height: '100%',
      width: '100%',
      paddingBottom: SH(50),
      backgroundColor: Colors.bgwhite,
    },
    bgcolorset: {
      backgroundColor: Colors.bgwhite,
    },
    minviewsigninscreen: {
      width: '100%',
      height: '100%',
      // marginHorizontal: '5%',
    },
    minflexview: {
      width: '100%',
      height: '100%',
    },
    checkoutboxwrap: {
      marginTop: SH(10),
    },
    heartimagstyle: {
      height: SH(160),
      width: '100%',
      borderRadius: SW(7),
    },
    setheightviewfit: {
      height: SH(200),
    },
    setwhitebox: {
      width: '100%',
      paddingBottom: SH(10),
      borderRadius: SW(20),
      backgroundColor: Colors.white_text_color,
      marginBottom: SH(20),
      shadowColor: Colors.indigo_color,
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 25,
      },
      shadowOpacity: 0.58,
      shadowRadius: Platform.OS === 'ios' ? 2 : 25,
      elevation: Platform.OS === 'ios' ? 1 : 0,
    },
    cartboxwrap: {
      borderTopLeftRadius: SW(15),
      borderTopRightRadius: SW(15),
      borderBottomRightRadius: 0,
      borderBottomLeftRadius: 0,
      height: '100%',
    },
    flexicondighit: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    twoflexview: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    flexsetviewwhitebox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      paddingHorizontal: SW(20),
    },
    yourordertextset: {
      fontSize: SF(25),
      color: Colors.chinese_black,
      fontWeight: '700',
      fontFamily: Fonts.Metropolis_Medium,
      marginRight: SW(30),
    },
    twodigitset: {
      fontSize: SF(15),
      color: Colors.chinese_black,
      fontWeight: '600',
      marginLeft: SW(8),
      fontFamily: Fonts.Metropolis_Medium,
    },
    bgcolorhomeaddresh: {
      padding: SW(15),
      marginTop: SH(20),
      borderRadius: SW(12),
      backgroundColor: Colors.theme_background,
      shadowColor: '#b5b2b2',
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 5,
        minHeight: '100%',
      },
      shadowOpacity: 1,
      shadowRadius: Platform.OS === 'ios' ? 2 : 50,
      elevation: Platform.OS === 'ios' ? 1 : 15,
      overflow: 'hidden',
      marginHorizontal: SW(20),
    },
    flexhomeaddresh: {
      flexDirection: 'row',
      width: '50%',
    },
    flexhomeaddreshtwo: {
      flexDirection: 'row',
      width: '50%',
      alignItems: 'center',
    },
    minflehomeandedit: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    minflehomeandedittwo: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    satyanilayam: {
      fontSize: SF(15),
      color: Colors.white_text_color,
      fontWeight: '700',
      marginLeft: SW(8),
      fontFamily: Fonts.Metropolis_Medium,
    },
    satyanilayamtwo: {
      fontSize: SF(15),
      color: Colors.white_text_color,
      fontWeight: '700',
      fontFamily: Fonts.Metropolis_Medium,
    },
    homeaddress_text_color: {
      flexDirection: 'row',
      color: Colors.white_text_color,
      fontWeight: '600',
      marginLeft: SW(8),
      lineHeight: SH(17),
      fontSize: SF(12),
      fontFamily: Fonts.Metropolis_Medium,
      marginBottom: 4, // Add spacing between address lines
    },
    editaddress_text_color: {
      fontSize: SF(15),
      color: Colors.white_text_color,
      fontWeight: '600',
      marginLeft: SW(8),
      fontFamily: Fonts.Metropolis_Medium,
    },
    setclockbgview: {
      backgroundColor: Colors.maximum_yellow_red_color,
      height: SH(35),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: SW(35),
      borderRadius: SW(5),
      marginRight: SW(10),
    },
    setimagehightwidth: {
      height: SH(140),
      width: SW(120),
      borderRadius: SW(15),
      marginRight: SW(15),
    },
    checkoutimage: {
      height: SH(80),
      width: SW(80),
      borderRadius: SW(15),
      marginRight: SW(15),
    },
    flexiconandimagetext: {
      flexDirection: 'row',
    },
    setplusminusflex: {
      flexDirection: 'row',
      paddingTop: SH(3),
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SW(90),
      paddingBottom: SH(3),
      paddingHorizontal: SW(5),
      backgroundColor: Colors.gray_html_color,
      borderRadius: SW(100),
    },
    minustextstyle: {
      fontSize: SF(16),
      fontWeight: '700',
      marginLeft: SW(10),
      marginRight: SW(10),
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.theme_background,
    },
    removeItemIcon: {
      marginLeft: 10,
    },
    digitalsawtwext: {
      fontSize: SF(18),
      fontWeight: '700',
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.theme_background,
    },
    friedricetext: {
      fontSize: SF(12),
      color: Colors.vampire_black_color,
      fontWeight: '700',
      fontFamily: Fonts.Metropolis_Medium,
    },
    pistahouse: {
      fontSize: SF(15),
      color: Colors.vampire_black_color,
      fontFamily: Fonts.Nuntion_bold,
      paddingRight: SW(10),
    },
    flexminviewcount: {
      flexDirection: 'row',
      marginVertical: SH(5),
      padding: SW(5),
      backgroundColor: Colors.bgwhite,
      shadowColor: '#b5b2b2',
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 5,
        minHeight: '100%',
      },
      shadowOpacity: 1,
      shadowRadius: Platform.OS === 'ios' ? 2 : 50,
      elevation: Platform.OS === 'ios' ? 1 : 6,
      borderRadius: SW(12),
    },
    applybutton: {
      borderRadius: SW(100),
      height: SH(50),
    },
    paymentbutton: {
      backgroundColor: Colors.mandarin_color,
      borderRadius: SW(100),
      height: SH(50),
    },
    textstyle: {
      color: Colors.white_text_color,
    },
    textstylepayment: {
      color: Colors.white_text_color,
    },
    textstylepaymenttwo: {
      color: Colors.white_text_color,
      marginRight: SW(40),
    },
    setbutttonview: {
      width: '40%',
      height: SH(45),
    },
    textinputandbuttonflex: {
      backgroundColor: Colors.bgwhite,
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderRadius: SW(30),
      shadowColor: Colors.indigo_color,
      fontFamily: 'DMSans-Medium',
      paddingLeft: SW(17),
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 25,
      },
      shadowOpacity: 0.58,
      shadowRadius: Platform.OS === 'ios' ? 2 : 25,
      elevation: Platform.OS === 'ios' ? 1 : 2,
      height: SH(50),
      overflow: 'hidden',
    },
    containerStyle: {
      // width: '60%',
      zIndex: 2
    },
    inputContainerStyle: {
      backgroundColor: Colors.bgwhite,
    },
    inputcarttextstyle: {
      fontSize: SF(15),
      color: Colors.old_silver_color,
      fontWeight: '700',
      width: SW(160),
      fontFamily: Fonts.Metropolis_Medium,
    },
    inputInContainerStyle: {
      color: Colors.black_text_color,
    },
    setviewlistbill: {
      color: Colors.black_text_color,
      width: '100%',
      paddingVertical: SH(10),
      borderRadius: SW(20),
      marginBottom: SH(20),
      shadowColor: Colors.indigo_color,
      fontFamily: 'DMSans-Medium',
      paddingLeft: SW(17),
      backgroundColor: Colors.bgwhite,
      shadowColor: '#b5b2b2',
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 5,
        minHeight: '100%',
      },
      shadowOpacity: 1,
      shadowRadius: Platform.OS === 'ios' ? 2 : 5,
      elevation: Platform.OS === 'ios' ? 1 : 15,
      overflow: 'hidden',
    },
    flexrowspacebeetveen: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      paddingRight: SW(20),
    },
    subtotaltext: {
      color: Colors.chinese_black,
      fontSize: SF(15),
      fontWeight: '700',
      width: SW(160),
      fontFamily: Fonts.Metropolis_Medium,
    },
    digitaltext: {
      color: Colors.chinese_black,
      fontSize: SF(15),
      fontWeight: '600',
      fontFamily: Fonts.Metropolis_Medium,
    },
    digitaltextsettwo: {
      color: Colors.theme_background,
      fontSize: SF(20),
      fontFamily: Fonts.Poppins_Medium,
    },
    centerviewbutton: {
      flexDirection: 'row',
      alignItems: 'center',
      width: '60%',
    },
    flexdiractionrowbutton: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: SH(30),
    },
    flexdiractionrowbuttontwo: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginTop: SH(10),
    },
    positiontoarrowsset: {
      position: 'absolute',
      right: SW(30),
    },
    flotbuttonright: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: SH(60),
    },
    positionabsolutesetbutton: {
      position: 'absolute',
      bottom: SH(0),
      backgroundColor: Colors.bgwhite,
      width: '100%',
      paddingBottom: 10,
      shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 2 : 25,
      },
      shadowOpacity: 0.58,
      shadowRadius: Platform.OS === 'ios' ? 5 : 25,
      elevation: 3,
    },
    positionabsolutesetCartbutton: {
      position: 'absolute',
      bottom: SH(0),
      backgroundColor: Colors.bgwhite,
      width: '100%',
      paddingBottom: SH(25),
      elevation: 10
    },
    accountbutton: {
      marginBottom: SH(15),
      position: 'relative',
      top: SH(15),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingRight: SW(10),
    },
    textcenyet: {
      paddingLeft: SW(25),
      width: '45%',
    },
    dolardtextset: {
      color: Colors.black_text_color,
      fontSize: SF(17),
      fontFamily: Fonts.Metropolis_Medium,
    },
    viewdetailesbilltext: {
      fontSize: SF(14),
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.theme_background,
    },
    rating_countaltextsettwo: {
      color: Colors.black_text_color,
      fontSize: SF(17),
      fontFamily: Fonts.Metropolis_Medium,
    },
    setbuttonwidthview: {
      width: '50%',
    },
    cartFaltContainerStyle: {
      paddingHorizontal: SW(15),
    },
    emptyCartContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyCartText: {
      color: '#000000',
    },
    padH20: {
      paddingHorizontal: SW(20),
    },
    centerBtn: {
      justifyContent: 'center',
    },
    successtyle: {
      width: SW(200),
      height: SH(150),
      alignSelf: 'center',
    },
    reviewText: {
      fontSize: SF(17),
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.text_color,
    },
    rightBoxCart: {
      paddingRight: SW(10),
      flex: 1,
    },
    ColorTewxtStyle: {
      fontSize: SF(17),
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.black_text_color,
    },
    ColorTewxtStyletwo: {
      fontSize: SF(17),
      fontFamily: Fonts.Nuntion_bold,
      color: Colors.black_text_color,
    },
    Flexrowcolor: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    modalBackground: {
      flex: 1,
      justifyContent: 'flex-end', // Position the modal at the bottom
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay
    },
    modalContainer: {
      height: 250,
      backgroundColor: 'white',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      position: 'relative', // This allows the close button to be positioned absolutely inside
    },
    modalText: {
      fontSize: 15,
      marginBottom: 20,
      color: '#353535FF',
    },
    headerText: {
      color: '#000000',
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 1,
    },
    closeButton: {
      flexDirection : 'row',
      justifyContent : 'space-between'
    },
    loginButtonCont : {
      backgroundColor : Colors.theme_background,
      justifyContent : 'center',
      alignItems :'center',
      padding : 10,
      borderRadius : 5,
      marginBottom : 15
    },
    normalText : {
      color : '#ffffff',
      fontSize : 18
    }
  });
