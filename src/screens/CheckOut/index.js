export {default as CheckOutScreen} from './CheckOutScreen';




  // const handleOnlinePayment = async () => {
  //   if (
  //     !Add?.billing?.first_name ||
  //     !Add?.billing?.last_name ||
  //     !Add?.billing?.address_1 ||
  //     !Add?.billing?.address_2 ||
  //     !Add?.billing?.city ||
  //     !Add?.billing?.state ||
  //     !Add?.billing?.postcode ||
  //     !Add?.billing?.country
  //   ) {
  //     const msg = t('Please Enter Complete Address Details Before Placing The Order');
  //     setAlertMessage(msg);
  //     setAlertVisible(true);
  //     setIsModalVisible(false);
  //     return { success: false, message: msg };
  //   }
  
  //   try {
  //     const response = await fetch("http://10.0.2.2:3000/create-payment-intent", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         amount: Math.round(totalPrice * 100), 
  //         currency: "inr",
  //         stripeCustomerId: stripeCustomerID, 
  //       }),
  //     });
  
  //     const { paymentIntent, ephemeralKey, customerId, error } = await response.json();
  
  //     if (error || !paymentIntent || !ephemeralKey || !customerId) {
  //       const msg = error || "Unable to initialize payment";
  //       Alert.alert("Error", msg);
  //       return { success: false, message: msg };
  //     }
  
  //     const { error: initError } = await initPaymentSheet({
  //       merchantDisplayName: "My Shop",
  //       customerEphemeralKeySecret: ephemeralKey,
  //       customerId,
  //       paymentIntentClientSecret: paymentIntent,
  //       // allowsDelayedPaymentMethods: true,
  //     });
  
  //     if (initError) {
  //       Alert.alert("Error", initError.message);
  //       return { success: false, message: initError.message };
  //     }
  
  //     const { error: paymentError } = await presentPaymentSheet();
  
  //     if (paymentError) {
  //       Alert.alert("Payment Failed", paymentError.message);
  //       return { success: false, message: paymentError.message };
  //     }
  
  //     await dispatchProductdata("Stripe");
  //     // await dispatch(Get_Cart_Action(stripeCustomerID));
  //     onOkButton();
  
  //     Alert.alert("Success", "Your payment was successful and order placed!");
  //     setIsModalVisible(false);
  //     return { success: true, message: "Payment successful and Place Order" };
  
  //   } catch (err) {
  //     console.error("Stripe Payment Error:", err);
  //     Alert.alert("Error", "Something went wrong while processing payment.");
  //     setIsModalVisible(false);
  //     return { success: false, message: err.message || "Unexpected error" };
  //   }   
  // };  
  // // console.log(handleOnlinePayment, 'handleOnlinePayment:');
  // console.log("handleOnlinePayment:", handleOnlinePayment());