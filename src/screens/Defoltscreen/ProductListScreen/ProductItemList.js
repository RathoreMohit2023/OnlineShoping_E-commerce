import React, { useState, useEffect, useMemo } from "react";
import { View, FlatList, Alert, ToastAndroid } from "react-native";
import { ProductItemListStyle } from '../../../styles';
import { RouteName } from '../../../routes';
import { useDispatch } from "react-redux";
import { SH } from '../../../utils';
import { useSelector } from "react-redux";
import { price_symbol_action } from '../../../redux/action/CommonAction';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import ProductListFun from "../../../components/FlatListRender/ProductListFun";
import Spacing from "../../../components/commoncomponets/Spacing";
import ConfirmationAlert from "../../../components/commoncomponets/ConfirmationAlert";
import { ScrollView } from 'react-native-virtualized-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import images from "../../../assets/images";
import { Create_Wishlist_Action } from "../../../redux/action/CreateWishlistAction";
import { Get_Wishlist_Action } from "../../../redux/action/GetWishListAction";
import { Delete_Wishlist_Action } from "../../../redux/action/DeleteWishlistAction";

const ProductItemList = (props) => {
  const [alertVisible1, setAlertVisible1] = useState(false);
  const [alertMessage1, setAlertMessage1] = useState('');

  const [alertVisible2, setAlertVisible2] = useState(false);
  const [alertMessage2, setAlertMessage2] = useState('');
  const { pricesymboldata } = useSelector(state => state.commonReducer) || {};
  const { Products } = useSelector(state => state.productReducer) || {};
  console.log(Products, 'Products list data:');
  
  const {UserData} = useSelector(state => state.getUserDetailsReducer) || {};
  const { navigation } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const ProductItemListStyles = useMemo(() => ProductItemListStyle(Colors), [Colors]);
  
  const {GetWishlist} = useSelector(state => state.getWishlistReducer) || {};
  const dispatch = useDispatch();
  const [liked, setLiked] = useState([]);

  let PriceSymbol = '₹';

  useEffect(() => {
    dispatch(price_symbol_action(PriceSymbol));
  }, [dispatch]);

  useEffect(() => {
    if (GetWishlist && GetWishlist.wishlist) {
      const likedItems = GetWishlist.wishlist.map(item => item.id);
      setLiked(likedItems);
    }
  }, [GetWishlist]);

  const LikUnlikeFun = async id => {
    console.log('ProductItemList id:', id);
    
    try {
      if (id && id != null  && UserData && UserData?.id) {
        // Check if item is already liked
        if (liked.includes(id)) {
          // Item is already in the wishlist, remove it
          const delPost = {
            product_id: id
          };
          const delmsg = await dispatch(Delete_Wishlist_Action(delPost));
          if (delmsg && delmsg.status === "success") {
            dispatch(Get_Wishlist_Action()); // Refresh wishlist
            setAlertMessage1(delmsg?.message);
            setAlertVisible1(true);
          }
        } else {
          // Item is not in the wishlist, add it
          const postData = {
            product_id: id
          };
          const msg = await dispatch(Create_Wishlist_Action(postData));
          if (msg && msg.status === "success") {
            dispatch(Get_Wishlist_Action()); // Refresh wishlist
            setAlertMessage1(t('Product_Added_to_wishlist'));
            setAlertVisible1(true);
          } else if (msg && msg.code === "item_exists") {
            setAlertMessage1(t('Product_Already_in_Wishlist'));
            setAlertVisible1(true);
          }
        }
      }
      else {
        Alert.alert('Login Required', 'Please log in to continue.');
      }
    } catch (error) {
      console.error('Error updating wishlist:', error);
      Alert.alert(t('There_was_an_error_updating_the_wishlist'));
    }
  };
  return (
    <>
      {/* <Spacing /> */}
      {/* <AppHeader Iconname={true} headerTitle={t("Product_List")} onPress={() => navigation.navigate(RouteName.HOME_SCREEN)} /> */}
      <View style={[ProductItemListStyles.minstyleviewphotograpgy, ProductItemListStyles.bgcolorset]}>
        <ScrollView
        showsVerticalScrollIndicator={false}
        >
          <View style={ProductItemListStyles.minflexview}>
            <FlatList
              data={Products}
              numColumns={2}
              renderItem={({ item }) => (
                <ProductListFun
                  item={item}
                  id={item.id}
                  CartHandle={() => navigation.navigate(RouteName.CART_TAB)}
                  ProductDatilsHandle={() => navigation.navigate(RouteName.PRODUCT_DETAILS_SCREEN, { img: item?.images, title: item.name, price: item.price, id: item.id })}
                  pricesymboldata={pricesymboldata}
                  LikUnlikeFun={() => LikUnlikeFun(item.id)}
                  liked={liked}
                />
              )}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={ProductItemListStyles.listContainerStyle}
            />
            <Spacing space={SH(40)} />
          </View>
        </ScrollView>
      </View>
      <ConfirmationAlert
        message={alertMessage1}
        modalVisible={alertVisible1}
        setModalVisible={setAlertVisible1}
        onPressCancel={() => setAlertVisible1(!alertVisible1)}
        onPress={() => { setAlertVisible1(!alertVisible1)}}
        cancelButtonText={t("Cancel_Button")}
        buttonText={t("Ok")}
        animationIcon={true}
        source={images.loginsuccessful}
      />
       <ConfirmationAlert
        message={alertMessage2}
        modalVisible={alertVisible2}
        setModalVisible={setAlertVisible2}
        onPressCancel={() => setAlertVisible2(!alertVisible2)}
        onPress={() => { setAlertVisible2(!alertVisible2)}}
        cancelButtonText={t("Cancel_Button")}
        buttonText={t("Ok")}
        animationIcon={true}
        source={images.CancelAnimation}
      />
    </>
  );
};

export default ProductItemList;
