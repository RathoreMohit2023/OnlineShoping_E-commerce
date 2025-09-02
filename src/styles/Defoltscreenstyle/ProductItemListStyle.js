import {Platform, StyleSheet} from 'react-native';
import {SF, SH, SW, Fonts, Colors, widthPercent} from '../../utils';

export default ProductItemListStyle = Colors =>
  StyleSheet.create({
    contentContainerStyle: {
      width: '100%',
      height: 'auto',
    },
    minstyleviewphotograpgy: {
      height: '100%',
      width: '100%',
    },
    bgcolorset: {
      backgroundColor: Colors.bgwhite,
    },
    minviewsigninscreen: {
      flexDirection: 'row',
      justifyContent: 'center',
      height: '100%',
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: SW(5),
    },
    minflexview: {
      width: '100%',
      height: '100%',
    },
    pharamacyimagestyle: {
      width: widthPercent(45),
      height: '100%',
    },
    bgwhiteboxminviewWrap: {
       shadowOffset: {
        width: 0,
        height: Platform.OS === 'ios' ? 0.5 : 25,
      },
      shadowOpacity: 0.58,
      shadowRadius: Platform.OS === 'ios' ? 0.5 : 25,
      elevation: Platform.OS === 'ios' ? 0.2 : 4,
      backgroundColor: Colors.bgwhite,
      borderRadius: SW(10),
      marginVertical: SH(5),
      width: widthPercent(45),
      marginBottom: SH(10),
      marginHorizontal: '2.5%',
    },
    bgwhiteboxminview: {
      color: Colors.black_text_color,
      paddingBottom: SH(35),
    },
    ListItemHertWrap: {
      position: 'absolute',
      top: SH(3),
      right: SW(5),
    },

    setimageviewstyle: {
      height: SH(150),
    },
    textstylesimple: {
      paddingRight: SW(20),
      fontWeight: '700',
      fontSize: SF(16),
      paddingLeft: SW(15),
      paddingTop: SH(10),
      marginTop: SH(10),
    },
    textstylesimpletwo: {
      color: Colors.black_text_color,
      paddingRight: SW(20),
      fontSize: SF(17),
      paddingLeft: SW(15),
    },
    setplusbgcolorset: {
      backgroundColor: Colors.theme_background,
      width: SW(30),
      height: SH(30),
      borderTopLeftRadius: SW(10),
      borderBottomRightRadius: SW(10),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: SW(5),
      position: 'absolute',
      right: SW(0),
      bottom: SH(0),
    },
    justicenterflexrow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
    setflexstadr: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: SW(13),
    },
    setratingtextstyle: {
      fontSize: SF(14),
      fontFamily: Fonts.Metropolis_Medium,
      color: Colors.gray_text_color,
    },
    setherticon: {
      position: 'absolute',
      top: SH(5),
      right: SW(5),
    },
    HeartIconLike: {
      position: 'absolute',
      right: SW(5),
      top: SH(3),
      backgroundColor: Colors.second_alice_Blue_color,
      height: SW(30),
      width: SW(30),
      flexDirection: 'row',
      borderRadius: SH(290),
      alignItems: 'center',
      justifyContent: 'center',
    },
    settextcolorcenterlist: {
      paddingLeft: SW(15),
      fontFamily: Fonts.Metropolis_Medium,
      fontSize: SF(13),
      color: Colors.black_text_color,
    },

    textProductItemListStylesimple: {
      fontFamily: Fonts.Metropolis_Medium,
      fontSize: SF(17),
      color: Colors.black_text_color,
    },
    itemBoxStyle: {
      paddingHorizontal: SW(10),
    },
    priceText: {
      fontFamily: Fonts.Poppins_Medium,
      fontSize: SF(18),
      color: Colors.theme_background,
    },

    noItemInWishlist: {
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1
    },
    noItemWishlistText : {
      color : Colors.black_text_color
    }
  });
