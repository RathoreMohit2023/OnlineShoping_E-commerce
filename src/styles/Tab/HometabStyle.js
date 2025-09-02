
import { StyleSheet, Platform } from 'react-native';
import { SF, SH, SW, Fonts, Colors, widthPercent, } from '../../utils';

export default HometabStyle = (Colors) => StyleSheet.create({

  contentContainerStyle: {
    width: '100%',
    height: 'auto'
  },
  minstyleviewphotograpgy: {
    flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'center',
    height: '100%',
    width: '100%',
    backgroundColor: Colors.bgwhite,
  },
  bgcolorset: {
    backgroundColor: Colors.ghost_white_color
  },

  minviewsigninscreen: {
    width: '100%',
    height: '100%'
    // marginHorizontal: '5%',
  },
  minflexview: {
    width: '100%',
    height: '100%',
  },
  flexhomeimgandtext: {
    flexDirection: 'row',
    height: SH(50),
    alignItems: 'center',
  },
  minheaderflexview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: SW(10),
  },
  homeimagstyleusericon: {
    marginRight: SW(5),
  },
  homeimagstyle: {
    width: SW(25),
    height: SH(25),
    marginRight: SW(10),
  },
  hometext: {
    fontSize: SF(15),
    fontFamily: Fonts.Poppins_Medium,
    color: Colors.theme_background
  },
  address_text_color: {
    fontSize: SF(12),
    color: Colors.philippine_silver_color,
    fontFamily: Fonts.Poppins_Medium,
    marginTop: SH(-5),
    color: Colors.theme_background
  },
  heartimagstyle: {
    width: SW(62),
    height: SH(62),
    position: 'relative',
    left: SW(10),
  },
  flextextinput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: '3%',
    backgroundColor: Colors.input_bg_color,
    borderRadius: SW(13),
    marginHorizontal: '5%',
    width: '74%',
    height: Platform.OS === 'ios' ? 50 : 50,
  },
  setinputtext: {
    fontSize: SF(16),
    fontFamily: Fonts.Roboto_Medium,
  },
  flexinputstyle: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    backgroundColor: Colors.bgwhite,
    marginTop: SH(10),
  },
  seticonborder: {
    borderWidth: SW(1),
    padding: SW(12),
    border_color: Colors.border_color,
    borderRadius: SW(13)
  },
  placeholder: {
    height: SH(200),
    margin: SW(50),
    backgroundColor: Colors.bggray,
  },
  stickyComponent: {
    height: SH(30),
    backgroundColor: Colors.bg_red,
  },
  searchBarContainer: {
    backgroundColor: Colors.bg_red,
  },
  header: {
    backgroundColor: Colors.eerie_black_color,
    width: '100%',
    zIndex: 1,
  },
  searcjtextcolorstyle: {
    color: Colors.search_text_color,
    fontFamily: Fonts.Metropolis_Medium,
    fontSize: SF(16),
    marginLeft: SW(15),
  },

  setbgcolorviewtime: {
    marginRight: SW(15),
    marginBottom: SH(20),
    marginTop: SH(10),
    borderRadius: SW(10),
    width: SW(180),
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
    overflow: 'hidden'
  },
  flexrowsecenterimage: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: SH(5),
  },
  whiteboximage: {
    marginTop: SH(20),
    width: '100%',
    height: SH(120),
  },
  setnormatextstyle: {
    fontSize: SF(16),
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(18),
    paddingLeft: SW(15),
    color: Colors.theme_background
  },
  flexrowjuctycenter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingLeft: SW(15),
    paddingTop: SH(5)
  },
  flexrowsettext: {
    flexDirection: 'row',
    paddingHorizontal: SW(15),
    paddingBottom: SH(2),
  },
  settextprice: {
    fontSize: SF(17),
    fontWeight: '700',
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(21),
    marginRight: SW(10),
    color: Colors.theme_background
  },
  settextpricetwo: {
    fontSize: SF(14),
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(21),
    fontWeight: '700',
    marginRight: SW(10),
    color: Colors.black_text_color,
    textDecorationLine: 'line-through',
    textDecorationColor: Colors.text_red,
  },
  dealtextset: {
    fontSize: SF(13),
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(21),
    marginRight: 10,
    color: Colors.black_text_color,
  },
  timetextset: {
    fontSize: SF(16),
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(21),
    marginRight: SW(10),
    fontWeight: '700',
    color: Colors.black_text_color,
  },
  flexrocenterjusty: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    paddingTop: SH(8),
    paddingBottom: SH(8),
  },
  addbutttonwidth: {
    width: '85%',
  },

  setdescounrtextstyle: {
    color: Colors.white_text_color,
    fontSize: SF(12),
    fontFamily: Fonts.Metropolis_Medium,
  },
  outoftextset: {
    color: Colors.text_red,
    fontSize: SF(18),
    fontWeight: '700',
    fontFamily: Fonts.Metropolis_Medium,
    position: 'absolute',
    textAlign: 'center',
    width: '100%',
    top: SH(70),
  },
  minbgviewset: {
    marginRight: SH(20),
    marginBottom: SH(20),
    backgroundColor: Colors.bgwhite,
    borderRadius: SW(10),
    padding: SW(10),
    width: SW(180),
    marginLeft: SH(2),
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
    overflow: 'hidden',
    marginRight: SW(15),
    borderRadius: SW(7),
  },
  imagecengter: {
    width: '100%',
    marginTop: SH(12)
  },
  whiteboximagetwosettwo: {
    width: '100%',
    height: SH(70),
    borderRadius: SW(7),
  },

  settextcolorcenter: {
    fontFamily: Fonts.Metropolis_Medium,
    color: Colors.theme_background,
    paddingTop: SH(2),
    fontWeight: '700',
    fontSize: SF(16),
  },
  settextcolorcenterthree: {
    fontFamily: Fonts.Metropolis_Medium,
    paddingTop: SH(3),
    fontSize: SF(13),
    color: Colors.black_text_color
  },
  flexrowseticon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: SH(5),
  },
  flexrowseticon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: SH(5),
  },
  settextpricebold: {
    fontSize: SF(17),
    fontFamily: Fonts.Metropolis_Medium,
    fontWeight: '700',
    color: Colors.theme_background
  },
  seticonbgcolorview: {
    height: SH(30),
    width: SW(30),
    borderRadius: SW(7),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settextinbgcolor: {
    backgroundColor: Colors.theme_background,
    position: 'absolute',
    top: 0,
    paddingHorizontal: SW(20),
    height: SH(30),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomRightRadius: SW(13),
    borderTopLeftRadius: SW(13),
  },
  setdescounrtextstyle: {
    color: Colors.white_text_color,
    fontSize: SF(14),
    fontFamily: Fonts.Metropolis_Medium,
  },
  populaitemnearby: {
    width: SW(300),
    minHeight: SH(125),
    flexDirection: 'row',
    marginBottom: SH(5),
    padding: SW(5),
    marginTop: SH(2),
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
    overflow: 'hidden',
    marginRight: SW(15),
    borderRadius: SW(7),
  },
  flexrowtextandimage: {
    flexDirection: 'row',
    position: 'relative'
  },
  setplusicon: {
    position: 'absolute',
    bottom: 0,
    right: 0
  },
  setimagewidthsevnty: {
    width: '40%',
  },
  whiteboximagetwoset: {
    width: SW(100),
    height: SH(100),
    borderRadius: SW(7),
  },
  setwidthalltext: {
    width: '60%',
    // paddingRight:10,
  },
  settextcolorcenterthree: {
    fontFamily: Fonts.Metropolis_Medium,
    paddingTop: SH(3),
    fontSize: SF(15),
  },
  flexstarticon: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    width: '100%',
    alignItems: 'center',
  },
  ratingtextnumber: {
    fontFamily: Fonts.Metropolis_Medium,
    paddingTop: SW(3),
    fontSize: SF(16),
    marginLeft: SW(7),
  },
  flexrowsetrating: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  dicscounttextflex: {
    flexDirection: 'row',
  },

  flexcenterviewTWO: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  widtsetnew: {
    width: SW(140),
    backgroundColor: Colors.ghost_white_color,
    marginHorizontal: SW(10),
    borderRadius: SW(7),
    borderWidth:SH(1),
    borderColor:Colors.second_alice_Blue_color,
    flex:1
  },
  PopaularProductList: {
    width: widthPercent(43),
    backgroundColor: Colors.ghost_white_color,
    marginHorizontal: SW(10),
    borderRadius: SW(7),
    borderWidth:SH(1),
    borderColor:Colors.second_alice_Blue_color,
    flex:1,
    marginBottom:SH(30)
  },
  imagecenterstyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: SW(100),
    height: SW(140),
  },
  textsetfood: {
    fontSize: SF(16),
    color: Colors.black_text_color,
    fontFamily: Fonts.Metropolis_Medium,
    textAlign: 'left',
    paddingTop: SH(4),
    paddingLeft:SH(10)
  },
  textset: {
    fontSize: SF(16),
    color: Colors.black_text_color,
    fontFamily: Fonts.Nuntion_bold,
    textAlign: 'left',
    paddingTop: SH(4),
    paddingLeft:SH(7)
  },
  settopcategoriesnine: {
    fontSize: SF(21),
    fontFamily: Fonts.Nuntion_bold,
    color: Colors.theme_background,
    marginBottom: SH(10),
  },
  settopcategoriesninetwo: {
    fontSize: SF(21),
    fontFamily: Fonts.Nuntion_bold,
    color: Colors.text_color,
  },
  settopmargin: {
    marginTop: SH(30),
    backgroundColor: Colors.bgwhite,
    overflow: 'hidden',
  },
  settopcategories: {
    fontSize: SF(21),
    fontWeight: '700',
    color: Colors.theme_background,
    paddingLeft: SW(20),
    paddingBottom: SH(6),
  },
  settopcategoriestwo: {
    fontSize: SF(21),
    fontWeight: '700',
    color: Colors.theme_background,
    paddingLeft: SW(15),
    paddingBottom: SH(15),
  },
  setflex: {
    overflow: 'hidden'
  },
  HeartIconLike: {
    position: 'absolute',
    right: SW(5),
    top: SH(3)
  },
  newHeartIconLike: {
    position: 'absolute',
    right: SW(10),
    top: SH(10)
  },
  homeHeartIconLike: {
    position: 'absolute',
    right: SW(25),
    top: SH(20),
    zIndex: 1,
    width: SW(35),
    height: SW(35),
    borderRadius: SW(100),
    backgroundColor: Colors.bgwhite,
    justifyContent: 'center',
    alignItems: 'center'
  },
  settextcolorcenterthreetow: {
    paddingLeft: SW(15),
    color: Colors.black_text_color,
    fontSize: SF(13)
  },
  settextcolorcentertwo: {
    fontFamily: Fonts.Metropolis_Medium,
    paddingTop: SH(3),
    fontSize: SF(13),
    color: Colors.black_text_color
  },
  homebtnadd: {
    height: SH(30)
  },
  minviewfunction: {
    borderRadius: SW(5),
    width: widthPercent(80),
    marginRight: SH(10),
    marginTop: SH(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  paginationContainer: {
    marginTop: SH(-10),
  },
  linearGradient: {
    borderRadius: SW(13),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SW(15),
    zIndex: 1,
    height: SH(150)
  },
  flexrowimagandtext: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%'
  },
  textContainer: {
    fontSize: SF(23),
    fontFamily: Fonts.Nuntion_bold,
    paddingHorizontal: SW(0),
    color: Colors.white_text_color,
    textAlign: 'left'
  },
  textContainertwo: {
    fontSize: SF(15),
    fontFamily: Fonts.Nuntion_Italic,
    color: Colors.white_text_color,
  },
  textbottomparegraph: {
    fontSize: SF(13),
    fontFamily: Fonts.Metropolis_Medium,
    lineHeight: SH(18),
    paddingRight: SW(20),
    textAlign: 'left',
    color: Colors.white_text_color,
  },
  textbottomparegraphTWO: {
    fontSize: SF(11),
    fontFamily: Fonts.Metropolis_Medium,
    position: 'absolute',
    textAlign: 'left',
    width: '100%',
    textAlign: 'right',
    fontWeight: '700',
    lineHeight: SH(18),
    paddingTop: SH(100),
    paddingRight: SW(20),
    marginTop: SH(10),
    color: Colors.white_text_color,
  },
  imagecenyer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%'
  },
  imagsetstyle: {
    width: '100%',
    height: 150,
    borderRadius: SW(13),
    // position: 'absolute',
    // top: SH(0),
    // right: SW(15),
    // transform: [{ rotate: '30deg' }],
    // zIndex: 1
  },
  imagsetstylefoodyitemdata: {
    width: SW(140),
    height: SW(140),
    borderRadius: SW(7),
  },
  PopularImageStyle: {
    width: widthPercent(43),
    height:'100%',
    borderRadius: SW(7),
  },
  categoryContainer: {
    paddingHorizontal: SW(10),
  },
  addBtnStyle: {
    backgroundColor: Colors.theme_background,
    alignItems: 'center',
    borderRadius: SW(100),
    paddingVertical: SH(5)
  },
  textBtnStyle: {
    fontFamily: Fonts.Metropolis_Medium,
    fontSize: SF(17),
    color: Colors.white_text_color
  },
  dealsContainer: {
    paddingLeft: SW(20),
    paddingRight: SW(10)
  },
  setdotactive: {
    width: SW(0),
    height: SW(0),
    borderRadius: SW(100),
  },
  paginationDot: {
    width: SW(0),
    height: SW(0),
    borderRadius: SW(100),
    marginHorizontal: SW(-4),
  },

  width70: {
    width: '70%'
  },

  popularItemImg: {
    width: SW(170),
    height: SH(200),
    position: 'absolute',
    right: SW(-20),
  },
  popularItemBox: {
    width: SW(320),
    height: SH(190),
    marginHorizontal: SW(10),
    padding: SW(15),
    backgroundColor: Colors.ghost_white_color,
    borderRadius: SW(15),
    shadowColor: '#F0F0F0',
    shadowOffset: {
      width: 0,
      height: Platform.OS === 'ios' ? 2 : 5,
      minHeight: '100%',
    },
    shadowOpacity: 1,
    shadowRadius: Platform.OS === 'ios' ? 2 : 25,
    elevation: Platform.OS === 'ios' ? 1 : 6,
    overflow: 'hidden',
    justifyContent: 'center'
  },
  brandItemName: {
    fontFamily: Fonts.Poppins_Medium,
    fontSize: SF(25),
    lineHeight: SH(30),
    color: Colors.theme_background
  },
  reviewText: {
    fontFamily: Fonts.Metropolis_Medium,
    fontSize: SF(16),
    color: Colors.gray_html_color
  },
  brandItemPrice: {
    fontFamily: Fonts.Poppins_Medium,
    fontSize: SF(22),
    color: Colors.black_text_color
  },
  ItemPlusStyle: {
    position: 'absolute',
    bottom: SH(15),
    right: SW(15)
  },
  flexRowAlCeJusSpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headingStyle: {
    fontSize: SF(20),
    fontFamily: Fonts.Metropolis_Medium,
    color: Colors.theme_background,
    paddingBottom: SH(6),
  },
  seeAllStye: {
    fontFamily: Fonts.Metropolis_Medium,
    fontSize: SF(16),
    color: Colors.theme_background
  },
  padH20: {
    paddingHorizontal: SW(20)
  },
  newArrivalBox: {
    width: '45%',
    marginBottom: SH(15),
    marginHorizontal: '2.5%',
    borderRadius: SW(7),
    backgroundColor: Colors.ghost_white_color,
    padding: SW(10),
    shadowColor: Colors.LighGrey,
    shadowOffset: {
      width: 0,
      height: Platform.OS === 'ios' ? 2 : 5,
      minHeight: '100%',
    },
    shadowOpacity: 1,
    shadowRadius: Platform.OS === 'ios' ? 2 : 25,
    elevation: Platform.OS === 'ios' ? 1 : 6,
    overflow: 'hidden'
  },
  newArrivalItemImage: {
    width: '100%',
    height: SH(150),
    borderRadius: SW(7),
  },
  brandName: {
    fontFamily: Fonts.Metropolis_Medium,
    fontSize: SF(14),
    color: Colors.black_text_color
  },
  pricCutTagStyle: {
    fontFamily: Fonts.Poppins_Medium,
    fontSize: SF(16),
    color: Colors.text_red,
    textDecorationLine: 'line-through',
    paddingRight: SW(10),
  },
  pricetagStyle: {
    fontFamily: Fonts.Poppins_Medium,
    fontSize: SF(16),
    color: Colors.black_text_color,
  },
  flexRowAlcen: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeadingTop: {
    fontFamily: Fonts.Poppins_Bold,
    fontSize: SF(30),
    color: Colors.black_text_color,
    textAlign: 'center',
    lineHeight: SH(40)
  },
  HeadingSmallTop: {
    fontFamily: Fonts.Roboto_Medium,
    fontSize: SF(17),
    color: Colors.gray_html_color,
    textAlign: 'center'
  },
  topDealsLeftBox: {
    width: SW(150)
  },
  DiscountBox: {
    position: 'absolute',
    left: SW(0),
    top: SH(0),
    backgroundColor: Colors.theme_background,
    borderBottomRightRadius: SW(7),
    paddingHorizontal: SW(10),
    paddingVertical: SH(5)
  },
  discountText: {
    fontFamily: Fonts.Roboto_Regular,
    fontSize: SF(14),
    color: Colors.white_text_color,
  },
  MinViewMobileCategory: {
    backgroundColor: Colors.white_text_color,
    padding: SH(5),
    marginRight: SH(10),
    borderRadius: SH(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.theme_background,
    paddingHorizontal: SH(20)
  },
  MinViewMobileCategorytwo: {
    backgroundColor: Colors.theme_background,
    padding: SH(5),
    marginRight: SH(10),
    borderRadius: SH(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.theme_background,
    paddingHorizontal: SH(20)
  },
  selectedSize: {
    backgroundColor: Colors.theme_background,
    padding: SH(5),
    marginRight: SH(10),
    borderRadius: SH(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.theme_background,
    paddingHorizontal: SH(20)
  },
  unselectedSize:{
    padding: SH(5),
    marginRight: SH(10),
    borderRadius: SH(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.theme_background,
    paddingHorizontal: SH(19)
  },
  CategoryTextStyle: {
    color: Colors.text_color,
    fontFamily: Fonts.Metropolis_SemiBold,
    fontSize: SF(12)
  },
  CategoryTextwhite: {
    color: Colors.white_text_color,
    fontFamily: Fonts.Metropolis_SemiBold,
    fontSize: SF(12)
  },
  FlexRowSpace: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  DiscountViewSet: {
    position:'absolute',
    top:SH(5),
    left:SH(5),
    backgroundColor:Colors.theme_background,
    padding:SH(5),
    paddingHorizontal:SH(12),
    borderRadius:SH(200),
    flexDirection:'row',
    justifyContent:'flex-start'
  },
  DiscountTextOff: {
    color:Colors.white_text_color,
    fontFamily:Fonts.Poppins_Medium,
    fontSize:SF(10)
  }
});
