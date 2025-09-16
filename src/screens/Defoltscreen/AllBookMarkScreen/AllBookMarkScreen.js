import React, { useMemo, useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  // TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import { ProductItemListStyle } from "../../../styles";
import { RouteName } from "../../../routes";
import { useDispatch, useSelector } from "react-redux";
import { SH, SF} from "../../../utils";
import { price_symbol_action } from "../../../redux/actiontypes/CommonTypes";
import { useTranslation } from "react-i18next";
import { useTheme, useNavigation } from "@react-navigation/native";
import  AllBookMarkFlatFun  from "../../../components/FlatListRender/AllBookMark";
import Spacing from "../../../components/commoncomponets/Spacing";
import ConfirmationAlert from "../../../components/commoncomponets/ConfirmationAlert";
import images from "../../../assets/images";
import { ScrollView } from "react-native-virtualized-view";
import { Get_Wishlist_Action } from "../../../redux/action/GetWishListAction";
import CommonLoader from "../../../components/commoncomponets/CommonLoader";
import { Delete_Wishlist_Action } from "../../../redux/action/DeleteWishlistAction";
import { Create_Wishlist_Action } from "../../../redux/action/CreateWishlistAction";

const AllBookMarkScreen = () => {
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const { pricesymboldata } = useSelector(state => state.commonReducer) || {};
  const { loading, GetWishlist } = useSelector(state => state.getWishlistReducer) || {};
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const ProductItemListStyles = useMemo(() => ProductItemListStyle(Colors), [Colors]);
  const navigation = useNavigation();
  const [liked, setLiked] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  let PriceSymbol = '₹';



  useEffect(() => {
    dispatch(Get_Wishlist_Action());
  }, [dispatch]);

  // useEffect(() => {
  //   dispatch(price_symbol_action(PriceSymbol));
  // }, [dispatch]);


  useEffect(() => {
    if (GetWishlist && GetWishlist.wishlist) {
      const likedItems = GetWishlist.wishlist.map(item => item.id);
      setLiked(likedItems);
      setWishlistItems(GetWishlist.wishlist);
    }
  }, [GetWishlist]);

  const onRefresh = async () => {
    setRefreshing(true);
    await dispatch(Get_Wishlist_Action());
    setRefreshing(false);
  };

  const likeUnlikeFun = async id => {
    try{
      if (id && id != null){
        if (liked.includes(id)){
          const delPost = {
            product_id: id,
          }
          const delmsg = await dispatch(Delete_Wishlist_Action(delPost));
          if (delmsg && delmsg.status === "Success") {
            setWishlistItems(prevItems => prevItems.filter(item => item.id !== id));
            setLiked(prevLiked => prevLiked.filter(likedId => likedId !== id));
            setAlertVisible(true);
            setAlertMessage(delmsg?.message);
          }
        }else{
          const postData = {
            product_id: id,
          }
          const msg = await dispatch(Create_Wishlist_Action(postData));
          if (msg && msg.status === "Success") {
            dispatch(Get_Wishlist_Action());
            setAlertVisible(true);
            setAlertMessage(t("Product_Added_to_Wishlist"));
          } else if (msg && msg.status === "Failed") {
            setAlertVisible(true);
            setAlertMessage(t("Product_Already_in_Wishlist"));
          }
        }
      }
    }catch(error){
      console.error(" Error Updating Wishlist", error);
      Alert.alert(t("There_Error_Was_Error_Updating_in_Wishlist"));
    }
  };


  return(
    <>
      {
        loading ? <CommonLoader /> : <>
          <View style={[ProductItemListStyles.minstyleviewphotograpgy, ProductItemListStyles.bgcolorset
          ]}>
            {wishlistItems && wishlistItems.length > 0 ? ( 
              <ScrollView
                refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} 
                    colors={[Colors.theme_background]}
                    showsVerticalScrollIndicator={false}
                  />
                }>
                  <View style={ProductItemListStyles.minflexview}>
                    <Spacing space={SH(5)}/>
                        <FlatList
                          data={wishlistItems}
                          numColumns={2}
                          renderItem={({item}) => (
                            <AllBookMarkFlatFun item={item} id={item.id}  
                              CartHandle = {() => navigation.navigate(RouteName.CART_TAB)}
                              ProductDetailsHandle = {() => navigation.navigate(RouteName.PRODUCT_DETAILS_SCREEN, {
                                id: item.id,
                                img: item?.image,
                                title: item.name,
                                price: item.price
                              })
                            }
                            pricesymboldata={pricesymboldata}
                            liked={liked}
                            likeUnlikeFun={likeUnlikeFun} />
                          )}
                          keyExtractor={item => item.id}
                          showsVerticalScrollIndicator={false}
                          contentContainerStyle={ProductItemListStyles.listContainerStyle}
                        />  
                        <Spacing space={SH(20)}/>
                  </View>
                </ScrollView>
            ) : (
              <View style={ProductItemListStyles.noItemInWishlist}>
                <Text style={ProductItemListStyles.noItemWishlistText}> {t("No_Item_in_Wishlist")}
                </Text>
              </View>
            )}
          </View>
          <ConfirmationAlert
            message={alertMessage}
            modalVisible={alertVisible}
            setModalVisible={setAlertVisible}
            onPressCancel={() => setAlertVisible(!alertVisible)}
            onPress={() => {
              setAlertVisible(!alertVisible);
            }}
            cancelButtonText={t('Cancel_Button')}
            buttonText={t('Ok')}
            animationIcon={true}
            source={images.loginsuccessful}
          />
        </>
      }
    
    </>
  );
};

export default AllBookMarkScreen;