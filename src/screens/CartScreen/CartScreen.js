import React, {useState, useMemo, useEffect, useRef} from 'react';
import {
  Text,
  View,
  StatusBar,
  FlatList,
  ScrollView,
  Alert,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {CartTabStyle} from '../../styles';
import CartFlatListFun from '../../components/FlatListRender/CartFlatListFun';
import Buttons from '../../components/commoncomponets/Button';
import Spacing from '../../components/commoncomponets/Spacing';
import VectorIcon from '../../components/commoncomponets/VectoreIcons';
import {RouteName} from '../../routes';
import {useSelector, useDispatch} from 'react-redux';
import {price_symbol_action} from '../../redux/action/CommonAction';
import {Colors, SF, SH} from '../../utils';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import {Delete_Cart_Action} from '../../redux/action/DeleteCartAction';
import {Get_Cart_Action} from '../../redux/action/GetCartAction';
import CommonLoader from '../../components/commoncomponets/CommonLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Modal} from 'react-native';
import CartFlatListAsync from '../../components/FlatListRender/CartFlatListAsync';
import { Cart_Action } from '../../redux/action/CartAction';

const CartTab = ({route, navigation}) => {
  const {product} = route.params || {};
  console.log(product, 'product comes in cart:');
  const [openModel, setOpenModel] = useState(false);
  const {dataDetaile} = useSelector(state => state.appDataReducer) || {
    dataDetaile,
  };
  const {pricesymboldata} = useSelector(state => state.commonReducer) || {};
  const {GetCart, loading} = useSelector(state => state.getCartReducer) || {}; // Get the loading state
  const {Add} = useSelector(state => state.getAddressReducer) || {};
  const {UserData} = useSelector(state => state.getUserDetailsReducer) || {};
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const CartTabStyles = useMemo(() => CartTabStyle(Colors), [Colors]);
  const [DisplayAlert, setDisplayAlert] = useState(0);
  const dispatch = useDispatch();
  const refreshControlRef = useRef(null); // Create a ref for the refresh control
  let PriceSymbol = '₹';
  console.log(GetCart, 'geting cart dataaaaaa')
  useEffect(() => {
    dispatch(price_symbol_action(PriceSymbol));
    const focusListener = navigation.addListener('focus', () => {
      setDisplayAlert(0);
      loadCartItems(); // Load items from AsyncStorage when the screen is focused
    });
    return focusListener; // Cleanup the event listener
  }, [navigation]);
  const [data, setData] = useState([]);
  const [refresh, setRefresh] = useState('');
  const [total, setTotal] = useState(0);
// console.log(data, 'data')
  useEffect(() => {
    postDataToCart()
    loadCartItems(); // Load items from AsyncStorage when component mounts
  }, []);
  useEffect(() => {
    if (GetCart && GetCart.length > 0) {
      const updatedCartItems = GetCart?.map(item => ({
        ...item,
        total,
      }));
      setData(updatedCartItems);
    } else {
      // console.log('useEffect set data empty')
      setData([]);
    }
  }, [GetCart]);

  // Calculate total based on data
  useEffect(() => {
    if (data.length > 0) {
      const newTotal = data.reduce(
        (acc, item) => acc + item.price * (item.quantity || 1),
        0,
      );
      setTotal(newTotal);
    } else {
      setTotal(0); // Reset total to 0 if cart is empty
    }
  }, [data]);

  const postDataToCart = async () => {
    if (UserData && UserData.id) {
      const storedCart = await AsyncStorage.getItem('cartItem');
      let cartItems = storedCart ? JSON.parse(storedCart) : [];
    
      // Loop through the cart items and dispatch each as an individual postData object
      cartItems.forEach(async (item) => {
        const postData = {
          product_id: item.product_id,
          quantity: item.quantity,
          variation_id: item.variation_id,
          variations: {
            attribute_pa_size: item.attributes.pa_size,
          },
        };
    
        // If color exists, add it to variations
        if (item.attributes.color) {
          postData.variations.attribute_pa_color = item.attributes.color;
        }
  
  
        // Dispatch each item separately as an object
        try {
          const response = await dispatch(Cart_Action(postData));
          if (response.status === true) {
            // console.log(`Product with ID ${item.product_id} dispatched`);
            await AsyncStorage.removeItem('cartItem');
            dispatch(Get_Cart_Action());
          }
        } catch (error) {
          console.error(`Error dispatching product with ID ${item.product_id}`, error);
        }
      });
      dispatch(Get_Cart_Action());
    }
  };
  

  const loadCartItems = async () => {
    try {
      // Dispatch the action to load cart data from the server
      await dispatch(Get_Cart_Action());
     
      // If GetCart from Redux is available and has items, use it
      if (GetCart && GetCart.length > 0 && UserData && UserData?.id) {
        const updatedCartItems = GetCart.map(item => ({
          ...item,
          total,
        }));
        setData(updatedCartItems);
      } else {
        // If GetCart is empty, check AsyncStorage
        const storedCartItems = await AsyncStorage.getItem('cartItem');
        if (storedCartItems) {
          const parsedCartItems = JSON.parse(storedCartItems);
          // console.log(parsedCartItems, '1');
          setData(parsedCartItems); // Set stored cart items in data
        } 
      }
    } catch (error) {
      console.error('Failed to load cart items:', error);

      // If an error occurs, check AsyncStorage for fallback cart items
      const storedCartItems = await AsyncStorage.getItem('cartItem');
      if (storedCartItems) {
        const parsedCartItems = JSON.parse(storedCartItems);
        // console.log(parsedCartItems, '2');
        setData([parsedCartItems]);
      } else {

        setData([]); // Clear data if no items found
      }
    }
  };
  const handelLogin =() =>{
    navigation.replace(RouteName.LOGIN_AND_REGISTRATION);
    setOpenModel(!openModel)
  }
  const toggleModal = () => {
    setOpenModel(!openModel);
  };

  const handleIncrease = index => {
    const updatedData = [...data];
    updatedData[index].quantity = (updatedData[index].quantity || 1) + 1;
    setData(updatedData);
  };

  const handleDecrease = index => {
    const updatedData = [...data];
  
    if (updatedData[index].quantity > 1) {
      updatedData[index].quantity -= 1;
      setData(updatedData);
    } else {
      console.warn("Quantity cannot be decreased below 1."); // Optional warning message
    }
  };
  
  

  const RemoveItemFun = (item, index) => {
    Alert.alert(t(item?.product_name), t('Are you sure want to remove ?'), [
      {
        text: t('Cancel'),
        style: 'cancel',
      },
      {
        text: t('Confirm'),
        onPress: async () => {
          const postData = {
            cart_item_key: item?.cart_item_key,
          };

          try {
            // Dispatch the delete action and wait for it to complete
            const response = await dispatch(Delete_Cart_Action(postData));

            if (response?.status === true) {
              const updatedData = [...data];
              updatedData.splice(index, 1); // Remove item from the array
              setData(updatedData);
              await dispatch(Get_Cart_Action());
            } else {
              console.error('Failed to delete item from the cart:', response);
            }
          } catch (error) {
            console.error('Error in cart deletion:', error);
          }
        },
      },
    ]);
  };
  // const RemoveCartAsync = async (item, index) => {
  //   Alert.alert(t(item?.product_name), t('Are you sure want to remove ?'), [
  //     {
  //       text: t('Cancel'),
  //       style: 'cancel',
  //     },
  //     {
  //       text: t('Confirm'),
  //       onPress: async () => {
  //         try {
  //           // Get current cart data from AsyncStorage
  //           const storedCartItems = await AsyncStorage.getItem('cartItem');
  //           if (storedCartItems) {
  //             const parsedCartItems = JSON.parse(storedCartItems);
  
  //             // Remove the item at the given index
  //             parsedCartItems.splice(index, 1);
  
  //             // Update AsyncStorage with the new cart data
  //             await AsyncStorage.setItem('cartItem', JSON.stringify(parsedCartItems));
  
  //             // Update local state to reflect the change
  //             setData(parsedCartItems);
  //             // console.log('Item removed from AsyncStorage');
  //           } else {
  //             // console.log('No items found in AsyncStorage');
  //           }
  //         } catch (error) {
  //           console.error('Error removing item from AsyncStorage:', error);
  //         }
  //       },
  //     },
  //   ]);
  // };

  const RemoveCartAsync = async (item, index) => {
    Alert.alert(
      t(item?.product_name),
      t('Are you sure want to remove ?'),
      [
        { text: t('Cancel'), style: 'cancel' },
        {
          text: t('Confirm'),
          onPress: async () => {
            try {
              const postData = { cart_item_key: item?.cart_item_key };
              const response = await dispatch(Delete_Cart_Action(postData));
  
              if (response?.status === true) {
                const updatedData = [...data];
                updatedData.splice(index, 1);
                setData(updatedData);
              }
  
              // ✅ Force reload cart from AsyncStorage or server
              dispatch(Get_Cart_Action());
            } catch (error) {
              console.error('Failed to delete item from the cart:', error);
              dispatch(Get_Cart_Action()); // Refresh anyway
            }
          },
        },
      ]
    );
  };
  
  
  const handelCheckOut = checkoutProducts => {
    // Pass the data with quantities
    if (UserData && UserData.id && GetCart && GetCart.length > 0) {
      navigation.navigate(RouteName.CHECK_OUT, {
        products: checkoutProducts,
        totalAmount: total,
      });
    } else {
      setOpenModel(true);
    }
  };

  const AddItemFun = () => {
    // Implement your add item functionality
  };

  const onRefresh = () => {
    // Call your API or refresh logic here
    dispatch(Get_Cart_Action()); // Call the action to fetch the cart again
    setRefresh(new Date().getTime()); // Refresh the state to trigger re-rendering
    loadCartItems();
  };

  return (
    <>
  <StatusBar barStyle="dark-content" backgroundColor={Colors.bgwhite} />
  {UserData && UserData?.id && data?.length > 0 ? (
    <ScrollView
      refreshControl={
        <RefreshControl
          ref={refreshControlRef}
          refreshing={loading} // Set refreshing based on the loading state
          onRefresh={onRefresh} // Call onRefresh when the user pulls to refresh
        showsVerticalScrollIndicator={false}
        />
      }>
      <View>
        <FlatList
          data={data}
          scrollEnabled={false}
          renderItem={({item, index}) => (
            <CartFlatListFun
              item={item}
              handleDecrease={() => handleDecrease(index)}
              handleIncrease={() => handleIncrease(index)}
              RemoveItemFun={() => RemoveItemFun(item, index)} // Pass the index to RemoveItemFun
              AddItemFun={() => AddItemFun()}
              pricesymboldata={pricesymboldata}
            />
          )}
          contentContainerStyle={CartTabStyles.cartFaltContainerStyle}
        />
      </View>
      <Spacing space={SH(180)} />
    </ScrollView>
  ) : UserData.length <= 0 && data?.length > 0 ? (
    <ScrollView
      refreshControl={
        <RefreshControl
          ref={refreshControlRef}
          refreshing={loading} // Set refreshing based on the loading state
          onRefresh={onRefresh} // Call onRefresh when the user pulls to refresh
        showsVerticalScrollIndicator={false}
        />
      }>
      <View>
        <FlatList
          data={data}
          scrollEnabled={false}
          renderItem={({item, index}) => (
            <CartFlatListAsync
              item={item}
              handleDecrease={() => handleDecrease(index)}
              handleIncrease={() => handleIncrease(index)}
              RemoveCartAsync={() => RemoveCartAsync(item, index)} // Pass the index to RemoveItemFun
              AddItemFun={() => AddItemFun()}
              pricesymboldata={pricesymboldata}
            />
          )}
          contentContainerStyle={CartTabStyles.cartFaltContainerStyle}
        />
      </View>
      <Spacing space={SH(180)} />
    </ScrollView>
  ) : (
    <View style={CartTabStyles.emptyCartContainer}>
      <Text style={CartTabStyles.emptyCartText}>
        {t('No_Item_in_Cart')}
      </Text>
    </View>
  )}

  {UserData && UserData?.id && data?.length > 0 && (
    <View style={CartTabStyles.positionabsolutesetCartbutton}>
      <View style={CartTabStyles.accountbutton}>
        <View style={CartTabStyles.textcenyet}>
          <Text style={CartTabStyles.viewdetailesbilltext}>
            {t('Total_Amount_Label')}
          </Text>
          <Text
            style={
              CartTabStyles.rating_countaltextsettwo
            }>{`${PriceSymbol} ${total.toFixed(2)}`}</Text>
        </View>
        <View style={CartTabStyles.setbuttonwidthview}>
          <Buttons
            title={t('Checkout_Label')}
            onPress={() => handelCheckOut(data)} // Pass data with quantities
          />
        </View>
      </View>
    </View>
  )}
  {UserData.length <=0 && data?.length > 0 && (
    <View style={CartTabStyles.positionabsolutesetCartbutton}>
      <View style={CartTabStyles.accountbutton}>
        <View style={CartTabStyles.textcenyet}>
          <Text style={CartTabStyles.viewdetailesbilltext}>
            {t('Total_Amount_Label')}
          </Text>
          <Text
            style={
              CartTabStyles.rating_countaltextsettwo
            }>{`${PriceSymbol} ${total.toFixed(2)}`}</Text>
        </View>
        <View style={CartTabStyles.setbuttonwidthview}>
          <Buttons
            title={t('Checkout_Label')}
            onPress={() => handelCheckOut(data)} // Pass data with quantities
          />
        </View>
      </View>
    </View>
  )}
  {loading ? <CommonLoader /> : null}
  <Modal
    animationType="slide"
    transparent={true}
    visible={openModel}
    onRequestClose={toggleModal}>
    <View style={CartTabStyles.modalBackground}>
      <View style={CartTabStyles.modalContainer}>
      <StatusBar
        barStyle={'light-content' } // Change text color
        backgroundColor={'rgba(0, 0, 0, 0.5)'} // Change background color
      />
        <View style={CartTabStyles.closeButton}>
          <View>
            <Text style={CartTabStyles.headerText}>Hi, You're not logged in</Text>
            <Text style={CartTabStyles.modalText}>To get Started, please login!</Text>
          </View>
          <TouchableOpacity onPress={toggleModal}>
            <VectorIcon
              icon="FontAwesome"
              name="close"
              size={SF(25)}
              color={Colors.theme_background}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={CartTabStyles.loginButtonCont} onPress={handelLogin}>
          <Text style={CartTabStyles.normalText}>{t('Login_Text')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={CartTabStyles.loginButtonCont}
          onPress={() => setOpenModel(!openModel)}>
          <Text style={CartTabStyles.normalText}>{t('Continue')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
</>

  );
};

export default CartTab;