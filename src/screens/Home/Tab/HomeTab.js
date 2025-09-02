import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StatusBar,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { HometabStyle } from '../../../styles';
import { RouteName } from '../../../routes';
import { useDispatch, useSelector } from 'react-redux';
import Spacing from '../../../components/commoncomponets/Spacing';
import PopularProduct from '../../../components/FlatListRender/PopularProduct';
import HomeCategoryFlatFun from '../../../components/FlatListRender/HomeCategoryFlatFun';
import MobileCategory from '../../../components/FlatListRender/MobileCategory';
import HomeFirstImageSlider from '../../../components/FlatListRender/HomeFirstImageSlider';
import TimeOut from '../../../components/FlatListRender/TimeOut';
import BottomTabMenu from '../../../components/commoncomponets/BottomTabMenu';
import { useTranslation } from 'react-i18next';
import { price_symbol_action } from '../../../redux/action/CommonAction';
import { SH, Colors } from '../../../utils';
import { ScrollView } from 'react-native-virtualized-view';
import { Device_Token_Action } from '../../../redux/action/DeviceTokenAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import { Get_Coupan_Action } from '../../../redux/action/GetCoupanAction';
import { Get_Category_Action } from '../../../redux/action/GetCategoryAction';
import { Get_Cart_Action } from '../../../redux/action/GetCartAction';
import { Get_Product_Action } from '../../../redux/action/GetProductAction';
import { Get_Order_Action } from '../../../redux/action/GetOrderAction';
import { Get_Address_Action } from '../../../redux/action/GetAdressAction';

const HomeTabset = props => {
  const [filterProducts, setFilterProducts] = useState([]);
  const [slectdate, setslectdate] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const PriceSymbol = '₹';

  const { Products } = useSelector(state => state.productReducer) || {};
  const { Category } = useSelector(state => state.categoryReducer) || {};

  const HometabStyles = useMemo(() => HometabStyle(Colors), [Colors]);

  useEffect(() => {
    const loadData = async () => {
      dispatch(price_symbol_action(PriceSymbol));
      dispatch(Get_Coupan_Action());
      dispatch(Get_Category_Action());
      dispatch(Get_Cart_Action());
      dispatch(Get_Product_Action());

      const SignUpData = await AsyncStorage.getItem('SignUpData');
      if (SignUpData) {
        const data = JSON.parse(SignUpData);
        if (data?.id) {
          dispatch(Get_Order_Action(data.id));
        }
      }
      const User = await AsyncStorage.getItem('User');
      if (User) {
        const userData = JSON.parse(User);
        dispatch(Get_Address_Action(userData.id));
      }
    };

    loadData();
  }, []);

  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      await Promise.all([
        dispatch(Get_Product_Action()),
        dispatch(price_symbol_action(PriceSymbol)),
        dispatch(Get_Coupan_Action()),
        dispatch(Get_Category_Action()),
      ]);
    } catch (error) {
      console.error('Error while refreshing:', error);
    } finally {
      setRefreshing(false);
    }
  }, [dispatch, PriceSymbol]);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const permission = await messaging().hasPermission();
        if (permission) {
          const userStoredData = await AsyncStorage.getItem('User');
          const FCMToken = await AsyncStorage.getItem('fcmToken');
          if (userStoredData && FCMToken) {
            const user = JSON.parse(userStoredData);
            // const token = JSON.parse(FCMToken);
            const token = FCMToken;
            dispatch(
              Device_Token_Action({ user_id: user?.id, device_token: token }),
            );
          }
        } else {
          console.log('Notification permission not granted');
        }
      } catch (error) {
        console.error('Error fetching user and fcm token:', error);
      }
    };

    fetchToken();
  }, [dispatch]);

  const selectedCategory = useCallback(
    id => {
      setslectdate(id);
      const filteredProduct = Products?.filter(item => {
        const cat = item.categories.find(cat => cat.id === id);
        return cat && item.on_sale === true;
      });
      setFilterProducts(filteredProduct);
    },
    [Products],
  );

  const shuffledProducts = useMemo(() => {
    const onSaleProducts = Products?.filter(
      product => product.on_sale === true,
    );
    for (let i = onSaleProducts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [onSaleProducts[i], onSaleProducts[j]] = [
        onSaleProducts[j],
        onSaleProducts[i],
      ];
    }
    return onSaleProducts;
  }, [Products]);

  return (
    <View style={HometabStyles.minstyleviewphotograpgy}>
      <StatusBar backgroundColor={Colors.bgwhite} barStyle={'dark-content'} />
      <BottomTabMenu {...props} selected={0} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={HometabStyles.contentContainerStyle}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={HometabStyles.minflexview}>
          <HomeFirstImageSlider
            onPress={() =>
              props.navigation.navigate(RouteName.PRODUCT_LIST_ITEM)
            }
          />
          <Spacing space={SH(30)} />
          <Text
            style={[HometabStyles.settopcategoriesnine, HometabStyles.padH20]}
          >
            {t('Categories_Label')}
          </Text>
          <FlatList
            data={Category}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <MobileCategory
                slectdate={slectdate}
                onPress={() => selectedCategory(item.id)}
                item={item}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 15 }}
          />
          <Spacing space={SH(30)} />
          <TimeOut />
          <FlatList
            data={filterProducts.length > 0 ? filterProducts : shuffledProducts}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <HomeCategoryFlatFun
                item={item}
                onPress={() =>
                  props.navigation.navigate(RouteName.PRODUCT_LIST_ITEM)
                }
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={HometabStyles.setflex}
            contentContainerStyle={HometabStyles.categoryContainer}
          />
          <Spacing space={SH(30)} />
          <View style={HometabStyles.bgcolorset}>
            <View
              style={[HometabStyles.flexRowAlCeJusSpBtn, HometabStyles.padH20]}
            >
              <Text style={HometabStyles.settopcategoriesnine}>
                {t('genraltitle_3')}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  props.navigation.navigate(RouteName.PRODUCT_LIST_ITEM)
                }
              >
                <Text style={HometabStyles.seeAllStye}>{t('ALL_Label')}</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={filterProducts.length > 0 ? filterProducts : Products}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item }) => (
                <PopularProduct
                  item={item}
                  onPress={() =>
                    props.navigation.navigate(RouteName.PRODUCT_LIST_ITEM)
                  }
                />
              )}
              numColumns={2}
              showsHorizontalScrollIndicator={false}
              style={HometabStyles.setflex}
              contentContainerStyle={HometabStyles.categoryContainer}
            />
            <Spacing space={SH(60)} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeTabset;
