import { SF, SH, SW, Fonts, Colors, } from '../../utils';
import { StyleSheet } from 'react-native';

export default NotificationStyle = (Colors) => StyleSheet.create({
  contentContainerStyle: {
    flex: 1,
    // backgroundColor : '#EBEBEBFF'
  },
  minstyleviewphotograpgy: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: '#F3F2F2FB',
  },
  minviewsigninscreen: {
    width: '100%',
    height: '100%',
  },
  refreshButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  minflexview: {
    width: '100%',
    height: '100%',
  },
  settingtext: {
    color: Colors.red,
    fontWeight: '600',
    fontSize: SW(15),
    fontFamily: Fonts.Metropolis_Medium,
  },
  settingtexttitle: {
    color: Colors.black_text_color,
    fontWeight: '700',
    fontSize: SF(21),
    paddingHorizontal: '5%',
    fontFamily: Fonts.Metropolis_Medium,
  },
  flexviewheader: {
    flexDirection: 'row',
    width: '90%',
    paddingHorizontal: '5%',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: SH(90),
  },
  imagesetus: {
    height: SH(100),
    width: SW(100),
    borderRadius: SW(10),
    right  : 20,
  },
  flexdiractionrow: {
    marginHorizontal : 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgwhite,
    paddingHorizontal: '5%',
    paddingVertical: SH(5),
    marginTop: SH(5),
    borderRadius: 10,
  },
  // Promotion background style
  promotionBg: {
    backgroundColor: Colors.promotionColor, // Custom background color for promotion
  },
  flexdiractionrowtwo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: SH(5),
    marginTop: SH(10),
  },
  textparegraph: {
    fontSize: SF(13),
    color: Colors.black_text_color,
    fontFamily: Fonts.Metropolis_Medium,
    fontWeight: 'bold',
  },
  twonavemberscreen: {
    fontSize: SF(12),
    color: Colors.black_text_color,
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(19),
    width: '90%',
    paddingTop: SH(3),
    flex: 1,
  },
  setparegraphwidth: {
    width: '75%',
    flex: 1,
  },
  setparegraphwidthtwo: {
    width: '75%',
    flex: 1,
    borderBottomColor: Colors.lightgray_color,
    borderBottomWidth: SW(1),
    paddingBottom: SH(10),
  },
  noNotificationsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noNotificationsText: {
    fontSize: SF(18),
    color: '#000000',
  },
  timestampText: {
    fontSize: SF(12),
    color: Colors.black_text_color,
    fontFamily: Fonts.Poppins_Regular,
  },
  promotionBg: {
    backgroundColor: '#000000', // Custom background color for promotion
  },
  promotionNotification: {
    marginHorizontal : 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDFADAFF',
    paddingHorizontal: '5%',
    paddingVertical: SH(5),
    marginTop: SH(5),
    borderRadius: 10,
  },
});
