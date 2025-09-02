import { StyleSheet } from 'react-native';
import { Fonts, Colors, SW, SH, SF } from '../../utils';

export default FilterStyle = (Colors) => StyleSheet.create({

   paHd20: {
      paddingHorizontal: SW(20)
   },
   FilterTitleStyle: {
      fontSize: SF(20),
      fontFamily: Fonts.Metropolis_SemiBold,
      fontWeight: '600',
      color: Colors.charcol_color,
   },
   categoryBox: {
      backgroundColor: Colors.LighGrey,
      borderRadius: SW(7),
      paddingHorizontal: SW(15),
      paddingVertical: SH(8),
      marginRight: SW(15),
      marginBottom: SH(10)
   },
   categoryText: {
      fontSize: SF(16),
      fontFamily: Fonts.Metropolis_SemiBold,
      color: Colors.charcol_color,
   },
   categoryActiveBox: {
      backgroundColor: Colors.theme_background
   },
   categoryActiveText: {
      color: Colors.white_text_color,
   },
   MinivalueStyle: {
      fontFamily: Fonts.Metropolis_SemiBold,
      fontSize: SF(17),
      color: Colors.black_text_color
   },
   MinValueBox: {
      borderWidth: SW(1),
      borderColor: Colors.gray_text_color,
      width: SW(70),
      paddingVertical: SH(5),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: SW(7)
   },
   FlexRow: {
      flexDirection: 'row',
      alignItems: 'center'
   },
   ValueStyle: {
      fontFamily: Fonts.OpenSans_Medium,
      fontSize: SF(19),
      color: Colors.black_text_color,
      marginLeft: SH(5)
   },
   MinLengthSlider: {
      height: SH(40),
   },
   FlextRowJusSpBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      // width: '100%',
   },
   ClearBtnStyle: {
      backgroundColor: Colors.bgwhite,
   },
   ClearBtnText: {
      color: Colors.text_red
   },
   BtnStyle: {
      // width: '45%'
   },
   BtnWarp: {
      paddingVertical: SH(10),
      paddingHorizontal: SW(20),
      shadowColor: '#b5b2b2',
      shadowOffset: {
         width: 0,
         height: Platform.OS === 'ios' ? 2 : 5,
         minHeight: '100%',
      },
      shadowOpacity: 1,
      shadowRadius: Platform.OS === 'ios' ? 2 : 50,
      elevation: Platform.OS === 'ios' ? 1 : 6,
      overflow: 'hidden',
   },
   width50: {
      width: '45%'
   }



});