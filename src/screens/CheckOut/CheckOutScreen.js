import React, {useState, useEffect, useMemo} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  // KeyboardAvoidingView,
  FlatList,
  TextInput,
  ScrollView,
  Alert
} from "react-native";

import {CartTabStyle} from "../../styles";
import CheckOutFlatFun from "../../components/FlatListRender/CheckOutFlatFun";
import Button from "../../components/commoncomponets/Button";
import Spacing from "../../components/commoncomponets/Spacing";
import VectorIcon from "../../components/commoncomponets/VectoreIcons";
import ConfirmationAlert from "../../components/commoncomponets/ConfirmationAlert";
import AppHeader from "../../components/commoncomponets/AppHeader";
import {useTranslation} from "react-i18next";
import {useTheme, useNavigation} from '@react-navigation/native';
import {RouteName} from "../../routes";
import { useSelector, useDispatch } from "react-redux";
import { price_symbol_action } from "../../redux/action/CommonAction";
import {SF, SH} from "../../utils";
import AsyncStorage from "@react-native-async-storage/async-storage";
import images from "../../images";
import { Create_Order_Action } from "../../redux/action/CreateOrderAction";
import { Get_Order_Action } from "../../redux/action/GetOrderAction";
// import CommonLoader from "../../components/commoncomponets/CommonLoader";
import PaymentModal from "../../components/commoncomponets/PaymentModal";
import { Clear_Cart_Action } from "../../redux/action/ClearCartAction";
import { Get_Cart_Action } from "../../redux/action/GetCartAction";
import { Get_Address_Action } from "../../redux/action/GetAdressAction";
// import PhonePePaymentSDK from 'react-native-phonepe-pg'

import { useStripe } from "@stripe/stripe-react-native";
import { line } from "d3-shape";


const Delivery_Charges = 40;

const CheckOutScreen = ({route}) => {
  const [address, setAddress] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { products, totalAmount } = route.params || {};
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const CartTabStyles = useMemo(() => CartTabStyle(Colors), [Colors]);
  const {pricesymboldata} = useSelector(state => state.commonReducer) || {};
  const {Coupan} = useSelector(state => state.getCoupanReducer) || {};
  const {Add} = useSelector(state => state.getAddressReducer) || {};
  const {GetCart, loading} = useSelector(state => state.getCartReducer) || {};
  const [alertMessageUpdate, setAlertMessageUpdate] = useState('');
  const [alertVisibleUpdate, setAlertVisibleUpdate] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);

  const [alertMessage1, setAlertMessage1] = useState('');
  const [alertVisible1, setAlertVisible1] = useState(false);
  const [count, setCount] = useState(1);
  const [totalPrice, setTotalPrice] = useState(null);
  const [Applycoupon, setApplyCoupon] = useState(0);
  const [coupan, setCoupan] = useState(null);
  const [value, setValue] = useState('');
  const [stripeCustomerID, setStripeCustomerID] = useState(null);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {initPaymentSheet, presentPaymentSheet} = useStripe();
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [ephemeralKey, setEphemeralKey] = useState(null);

  const pricesymbol = "₹";
  const alertdataupdate = {
    updateAler: t('Update_SuccessFull_Label'),
  };
  // const profileupdate = () => {
  //   navigation.navigate(RouteName.CHECK_OUT);
  // }

  useEffect(() => {
    dispatch(price_symbol_action(pricesymbol));
    fetchAddress();
    fetchStripeCustomer(); 
  },[]);

  const fetchAddress = async () => {
    if(totalAmount){
      setTotalPrice(totalAmount + Delivery_Charges);
    }
  }

  const fetchStripeCustomer = async () => {
    const StoredData = await AsyncStorage.getItem('User');
    if (StoredData) {
      const data = JSON.parse(StoredData);
      dispatch(Get_Address_Action(data.id));
      setStripeCustomerID(data.stripeCustomerID || null);
      console.log("stripeCustomerID value:", stripeCustomerID);
      
      // const id = data.id;
    }
    console.log("storeddata value:", StoredData);  
  }

  const onOkButton = () => {
    dispatch(Clear_Cart_Action());
    setTimeout(() => {
      dispatch(Get_Cart_Action());
    }, 2000);
    setTimeout(() => {
      navigation.navigate(RouteName.YOUR_ORDER_SCREEN);
    }, 2000);
  };

  // const updateNow = () => {
  //   navigation.navigate(RouteName.ADD_NEW_ADDRESS);
  // }

  const handleApplyCoupan = () => {
    const matchingCoupon = Coupan.find(coupon => coupon.code === value);
    {/*console.log(matchingCoupon, 'matchingCoupon');*/}
    

    if(matchingCoupon) {
      const discount = parseInt(matchingCoupon.amount);
      {/*console.log(discount, 'discount');*/}
      const minAmount = parseInt(matchingCoupon.minimum_amount);
      {/*console.log(minAmount, 'minAmount');*/}
      const maxAmount = parseInt(matchingCoupon.maximum_amount);
      {/*console.log(maxAmount, 'maxAmount');*/}
      if(totalPrice >= minAmount && totalPrice <= maxAmount) {
        const newPrice = totalPrice - discount;
        console.log(newPrice, 'newPrice');
        setCoupan(discount);
        setApplyCoupon(1);
        setTotalPrice(newPrice);
        setAlertVisibleUpdate(true);
        // setAlertMessageUpdate(alertdataupdate.updateAler);
        setAlertMessageUpdate(alertdataupdate.updateAler);
        }else if(totalPrice < minAmount) {
          Alert.alert('Minimum Cart Value', `The minimum cart value for this coupon is ${minAmount}`);
        }else if(totalPrice > maxAmount){
          Alert.alert("Maximum Cart Value Exceed", `The total price exceed the maximum amount for this coupon which is ${maxAmount}`);
        }
    } else {
      Alert.alert('Invalid Coupon', 'Please enter a valid coupon code.');
    }
  } 

  const fetchStripeBackend = async () => {
    try{
      const response = await fetch('http://10.0.2.2:3000/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(totalPrice * 100), 
          currency: "inr",
          stripeCustomerId: stripeCustomerID, 
        })
      })
      console.log('response value:', response);
      
      const {paymentIntent, ephemeralKey, customerId} = await response.json();
      console.log('paymentIntent value:', paymentIntent);
      console.log('ephemeralKey value:', ephemeralKey);
      console.log('customerId value:', customerId);
      
      setPaymentIntent(paymentIntent);
      setEphemeralKey(ephemeralKey);
      setStripeCustomerID(customerId);
      
      return {paymentIntent, ephemeralKey, customerId};
    }
    catch(error){
      console.error('failed to fetch payment intent', error);
      Alert.alert('Error', 'payment Could not be initialized');
    }
  }

  const validateAddress = () => {
    if(
      !Add?.billing?.first_name ||
      !Add?.billing?.last_name ||
      !Add?.billing?.address_1 ||
      !Add?.billing?.city ||
      !Add?.billing?.state ||
      !Add?.billing?.postcode ||
      !Add?.billing?.country
    ){
      return false;
    }
    return true;
  };

  const handleOnlinePayment = async () => {
    const {paymentIntent, ephemeralKey, customerId} = await fetchStripeBackend();
    console.log("Stripe payment value: ", paymentIntent, ephemeralKey, customerId);
    

    if(!paymentIntent || !ephemeralKey || !customerId){
      Alert.alert('Error', 'Payment Could not be initialized');
    }

    const { error: initError } = await initPaymentSheet({
            merchantDisplayName: "Onlinemobilestore",
            customerEphemeralKeySecret: ephemeralKey,
            customerId,
            paymentIntentClientSecret: paymentIntent,
            allowsDelayedPaymentMethods: true,
          });
      
          if (initError) {
            Alert.alert("Error", initError.message);
            return
          }
      
          const { error: paymentError } = await presentPaymentSheet();
      
          if (paymentError) {
            Alert.alert("Payment Failed", paymentError.message);
            return
          }
      
          await dispatchProductdata("Stripe", paymentIntent);
          await dispatch(Get_Cart_Action(stripeCustomerID));
          // onOkButton();
      
          // Alert.alert("Success", "Your payment was successful and order placed!");
          setIsModalVisible(false);
   
  }


  const handleCashOnDelivery = async () => {


    await dispatchProductdata("Cash On Delivery");
    await dispatch(Get_Cart_Action(stripeCustomerID));
    // {/*    dispatchProductdata("Cash On Delivery");  */ }
    // dispatch(Get_Cart_Action(customerID));
    setIsModalVisible(false);
  }

  // const dispatchProductdata = async (paymentMethod = "Cash On Delivery", transactionId = null) => {
  //   if(!Add || !stripeCustomerID) return console.warn("Address or Stripe Customer ID not found");

  //     const storedData = await AsyncStorage.getItem('User');
  //     if (!storedData){
  //         console.warn("User data not found");
  //         return;
  //     }

  //     const userData = JSON.parse(storedData);
  //     const userId = userData.id;

  //     const lineItems = products.map(product => ({
  //       product_id: product?.product_id,
  //       variation_id: product?.variation_id,
  //       quantity: product.quantity,
  //       price: ((product.price * product.quantity) - (coupan / products.length || 0)).toFixed(2),
  //       // total: totalPrice.toString(),
  //       total: ((product.price * product.quantity) - (coupan / products.length || 0)).toFixed(2),
  //       meta_data: [
  //         {
  //           key: 'color',
  //           value: product.attributes.color || '',
  //         },
  //         {
  //           key: 'pa_size',
  //           value: product.attributes.pa_size || '',
  //         },
  //       ],
  //     }));

  //     const postData = {
  //       customer_id: userId,
  //       stripe_customer_id: stripeCustomerID,
  //       billing: {
  //         first_name: !Add?.billing?.first_name,
  //         last_name: !Add?.billing?.last_name,
  //         address_1: !Add?.billing?.address_1,
  //         address_2: !Add?.billing?.address_2,
  //         city: !Add?.billing?.city,
  //         state: !Add?.billing?.state ,
  //         postcode: !Add?.billing?.postcode,
  //         country: !Add?.billing?.country,
  //       },
  //       shipping: {
  //         first_name: !Add?.billing?.first_name,
  //         last_name: !Add?.billing?.last_name,
  //         address_1: !Add?.billing?.address_1,
  //         address_2: !Add?.billing?.address_2,
  //         city: !Add?.billing?.city,
  //         state: !Add?.billing?.state ,
  //         postcode: !Add?.billing?.postcode,
  //         country: !Add?.billing?.country,
  //       },
  //       line_items: lineItems,
  //       total: totalPrice.toString(),
  //       payment_method: paymentMethod,
  //       transaction_id: transactionId || null,
  //       meta_data: [
  //         {
  //           key: 'Discount Amount',
  //           value: coupan || '0.00',
  //         }
  //       ]
  //     };
  //     console.log(postData, 'Post Data');
  //     try{
  //       const newOrder = await dispatch(Create_Order_Action(postData));
  //       console.log(newOrder, 'New Order');
  //       await dispatch(Get_Order_Action(userId));

  //       dispatch(Clear_Cart_Action());
  //       dispatch(Get_Order_Action(userId));
  //       setAlertMessage(t('Your_Order_has_been_placed_successfully'));
  //       setAlertVisible(true);
  //       return newOrder;
  //     }catch(error){
  //       console.error('Order Error:', error);
  //       Alert.alert("Error", "Failed to place order. Please try again.");
  //       return null;
  //     } 
  // };


  const dispatchProductdata = async (
  paymentMethod = "Cash On Delivery",
  transactionId = null,
  customerIdOverride = null
) => {
  try {
    // Fetch user data from AsyncStorage
    const storedData = await AsyncStorage.getItem('User');
    if (!storedData) {
      console.warn("User data not found in AsyncStorage");
      return null;
    }
    const userData = JSON.parse(storedData);
    const userId = userData.id;

    // Determine Stripe customer ID to use
    const customerId = customerIdOverride || stripeCustomerID;
    
    // Debug logs
    console.log("DEBUG dispatchProductdata called");
    console.log("DEBUG User ID:", userId);
    console.log("DEBUG Stripe Customer ID:", userId);
    console.log("DEBUG Address (Add):", Add);

    // Validate address and customer ID
    if (!userId) {
      console.warn("Stripe Customer ID not found");
      Alert.alert("Error", "Stripe Customer ID not found. Please try again.");
      return null;
    }
    if (!Add || !Add.billing) {
      console.warn("Address not found");
      Alert.alert("Error", "Address not found. Please add your billing address.");
      return null;
    }

    // Build line items
    const lineItems = products.map(product => ({
      product_id: product?.product_id,
      variation_id: product?.variation_id,
      quantity: product.quantity,
      price: ((product.price * product.quantity) - (coupan / products.length || 0)).toFixed(2),
      total: ((product.price * product.quantity) - (coupan / products.length || 0)).toFixed(2),
      meta_data: [
        { key: 'color', value: product.attributes?.color || '' },
        { key: 'pa_size', value: product.attributes?.pa_size || '' },
      ],
    }));

    // Prepare post data
    const postData = {
      customer_id: userId,
      stripe_customer_id: customerId,
      billing: Add.billing,
      shipping: Add.billing,
      line_items: lineItems,
      total: totalPrice?.toString(),
      payment_method: paymentMethod,
      transaction_id: transactionId || null,
      meta_data: [{ key: 'Discount Amount', value: coupan || '0.00' }],
    };

    console.log("DEBUG Post Data:", postData);

    // Dispatch create order action
    const newOrder = await dispatch(Create_Order_Action(postData));
    console.log("DEBUG New Order Response:", newOrder);

    // Refresh orders and clear cart
    await dispatch(Get_Order_Action(userId));
    await dispatch(Clear_Cart_Action());
    await dispatch(Get_Cart_Action(userId));

    setAlertMessage(t('Your_Order_has_been_placed_successfully'));
    setAlertVisible(true);

    return newOrder;
  } catch (error) {
    console.error("Order Error:", error);
    Alert.alert("Error", "Failed to place order. Please try again.");
    return null;
  }
};


  return(
    <View style={[CartTabStyles.minstyleviewphotograpgy, CartTabStyles.bgcolorset]}>
      <Spacing />
      <AppHeader 
        Iconname={true}
        headerTitle="Checkout"
        onPress={() => navigation.goBack()}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}>
          <View style={[CartTabStyles.minflexview, CartTabStyles.checkoutboxwrap]}>
            <View style={CartTabStyles.minviewsigninscreen}>
              <View style={CartTabStyles.setwhitebox}>
                <View style={CartTabStyles.flexsetviewwhitebox}>
                  <View style={CartTabStyles.twoflexview}>
                    <View style={CartTabStyles.settextflexview}>
                      <Text style={CartTabStyles.yourordertextset}>
                        {t('Order')}
                      </Text>
                    </View>
                    <View style={CartTabStyles.flexicondighit}>
                      <TouchableOpacity onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}>
                        <VectorIcon 
                          icon="FontAwesome"
                          name="shopping-bag"
                          size={SF(20)}
                          color={Colors.black_text_color}
                        />
                      </TouchableOpacity>
                      <Text style={CartTabStyles.twodigitset}>
                        {/* {totalQuantity}  */}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={CartTabStyles.bgcolorhomeaddresh}>
                  <View style={CartTabStyles.minflehomeandedit}>
                    <View style={CartTabStyles.flexhomeaddresh}>
                      <View>
                        <TouchableOpacity onPress={() => navigation.navigate(RouteName.OFFERS_TAB)}>
                          <VectorIcon 
                            icon="FontAwesome"
                            name="gift"
                            size={SF(30)}
                            color={Colors.white_text_color}
                          />
                        </TouchableOpacity>
                      </View>
                      <View>
                        <Text style={CartTabStyles.satyanilayam}>
                          {'    '} 
                          {Add?.first_name} {Add?.last_name}
                        </Text>
                        <Text style={CartTabStyles.homeaddress_text_color}>
                          {' '}
                          {Add?.billing?.address_1}{Add?.billing?.address_2} {' '}
                          {Add?.billing?.city} {Add?.billing?.state}{' '}
                          {Add?.billing?.country} {Add?.billing?.postcode}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate(RouteName.ADD_NEW_ADDRESS)}>
                      <VectorIcon 
                        icon="FontAwesome"
                        name="edit"
                        size={SF(30)}
                        color={Colors.white_text_color}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
                <Spacing space={SH(20)} />
                <View style={CartTabStyles.padH20}>
                  <FlatList 
                    data={products}
                    scrollEnabled={false}
                    renderItem={({item, index}) =>(
                      <CheckOutFlatFun item={item} 
                        onPress={() => navigation.navigate(RouteName.PRODUCT_DETAILS_SCREEN)}   
                        Applycoupon={Applycoupon}
                        pricesymboldata={pricesymboldata}
                        count={count}                   
                      />
                    )}
                  />
                  <Spacing />
                  <View style={CartTabStyles.textinputandbuttonflex}>
                    <View style={CartTabStyles.containerStyle}>
                      <TextInput 
                        style={CartTabStyles.inputContainerStyle}
                        placeholder="Enter Coupon Code"
                        value={value}
                        onChangeText={setValue}
                        returnKeyType="done"
                        placeholderTextColor={'#505050'}
                      />
                    </View>
                    <View style={CartTabStyles.setbutttonview}>
                      <Button
                        title={t('Apply Coupon')}
                        onPress={handleApplyCoupan}
                        buttonStyle={CartTabStyles.textstyle}                    
                      />
                    </View>
                  </View>
                  <Spacing space={SH(20)}/>
                  <View style={CartTabStyles.setviewlistbill}>
                    {Applycoupon === 0 ? (
                      <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Subtotal')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {totalAmount * count}
                        </Text>
                      </View>
                    ) : (
                      <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Subtotal')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {totalAmount * count}
                        </Text>
                      </View>
                    )}

                    {Applycoupon === 1 && (
                      <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Discount')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {coupan}
                        </Text>
                      </View>
                    )}
                     <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Delivery Charge')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {Delivery_Charges}
                        </Text>
                      </View>
                    {Applycoupon === 1 ? (
                      <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Total')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {totalPrice}
                        </Text>
                      </View>
                    ) : (
                      <View style={CartTabStyles.flexrowspacebeetveen}>
                        <Text style={CartTabStyles.subtotaltext}>
                          {t('Total')}
                        </Text>
                        <Text style={CartTabStyles.digitalsawtwext}>
                          {pricesymboldata} {totalPrice}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            </View>
          </View>
      </ScrollView>
      <View style={[
        CartTabStyles.positionabsolutesetbutton,
        CartTabStyles.bgcolorset
      ]}>
        <View style={CartTabStyles.accountbutton}>
          {Applycoupon === 0 ? (
            <View style={CartTabStyles.textcenyet}>
              <View>
                <Text style={CartTabStyles.digitaltextsettwo}>
                  {pricesymboldata} {totalPrice}
                </Text>
                <Text style={CartTabStyles.viewdetailesbilltext}>
                  {t('Total Amount')}
                </Text>
              </View>
            </View>
          ) : (
            <View style={CartTabStyles.textcenyet}>
              <View>
                <Text style={CartTabStyles.digitaltextsettwo}>
                  {pricesymboldata} {totalPrice}
                </Text>
                <Text style={CartTabStyles.viewdetailesbilltext}>
                  {t('Total Amount')}
                </Text>
              </View>
            </View>
          )}
          <View style={CartTabStyles.setbuttonwidthview}>
            <Button
              title={t('Place Order')}
              // onPress={() => setIsModalVisible(true)}  
              onPress={() => {
                if(validateAddress()){
                  setIsModalVisible(true);
                } else {
                  Alert.alert('Incomplete Details',
                    'Please fill all the required fields',
                    [
                      {
                        text: 'OK',
                        onPress: () => navigation.navigate(RouteName.ADD_NEW_ADDRESS),
                      },
                    ]
                  )
                }
              }}                
            />
          </View>
        </View>
      </View>
      <PaymentModal 
        visible={isModalVisible}
        onCashOnDelivery={handleCashOnDelivery}
        payOnline={handleOnlinePayment}
        onClose={() => setIsModalVisible(false)}
      />

      <ConfirmationAlert 
        message={alertMessageUpdate}
        visible={alertVisibleUpdate}
        setModalVisible={setAlertVisibleUpdate}
        onPressCancel={() => setAlertVisible(!alertVisibleUpdate)}
        onPress={() => {
          setAlertVisibleUpdate(!alertVisibleUpdate);
        }}
        buttonText={t('Ok')}
        animationIcon={true}
        source={images.loginsuccessful}
        Lottiewidthstyle={CartTabStyles.successtyle}
        bottominview={CartTabStyles.centerBtn}
      />

      <ConfirmationAlert 
        message={alertMessage}
        visible={alertVisible}
        setModalVisible={setAlertVisible}
        onPressCancel={() => setAlertVisible(!alertVisible)}
        onPress={() => {
          setAlertVisible(!alertVisible);
          onOkButton();
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Ok')}
        animationIcon={true}
        source={images.loginsuccessful}
      />

      <ConfirmationAlert 
        message={alertMessage1}
        visible={alertVisible1}
        setModalVisible={setAlertVisible1}
        onPressCancel={() => setAlertVisible1(!alertVisible1)}
        onPress={() => {
          setAlertVisible1(!alertVisible1);
          updateNow();
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Update_label')}
        animationIcon={false}
        source={images.updateImg}
      />
    </View>
  );
};

export default CheckOutScreen;
