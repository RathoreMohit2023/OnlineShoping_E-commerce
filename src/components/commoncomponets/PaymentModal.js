import React, {useState, useEffect} from "react";
import { useTranslation } from "react-i18next";
import {View, Text, TouchableOpacity, StyleSheet, Modal, Alert} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { RouteName } from "../../routes";
import LottieView from "lottie-react-native";



const PaymentModal = ({
  visible,
  onClose,
  onCashOnDelivery,
  payOnline, 
}) => {
  const [successVisible, setSuccessVisible] = useState(false);
  const navigation = useNavigation();
  const { t } = useTranslation();

  useEffect(() => {
    let timer;
    if(successVisible){
      timer = setTimeout(() => {
        setSuccessVisible(false);
        onClose();
        navigation.navigate(RouteName.YOUR_ORDER_SCREEN);
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [successVisible])


  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigation.replace(RouteName.YOUR_ORDER_SCREEN, { newOrder: orderData });
  //   }, 2000); // or whatever delay fits your animation
  //   return () => clearTimeout(timer);
  // }, []);
  

  // const handleAction = (actionfn) => {
  //   setSuccessVisible(true);
  //   actionfn && actionfn();
  // };

  const handleAction = async (actionfn) => {
    try{
      if(actionfn){
        await actionfn();
      }
      setSuccessVisible(true);
    }
    catch(error){
      console.error("Payment Order failed", error);
      Alert.alert('', t('Error', 'Something went wrong, Please try again'));
    }

  }

  return(
    <>
      {/* payment modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={visible && !successVisible}
        onRequestClose={() => onClose()}>
          <View style={styles.centerView}>
            <View style={styles.modalView}>
            <Text style={styles.modalHeaderText}>
              {t('Select Payment Method')}
            </Text>

            <TouchableOpacity
              onPress={() => handleAction(onCashOnDelivery)}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>
                {t('Cash On Delivery')}
              </Text>
            </TouchableOpacity>



            <TouchableOpacity
              onPress={() => handleAction(payOnline)}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>
                {t('Payment Online')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              // onPress={() => onClose()}
              onPress={onClose}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>
                {t('Cancel')}
              </Text>
            </TouchableOpacity>
            </View>
          </View>
      </Modal>

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={successVisible}
        onRequestClose={() => setSuccessVisible(false)}>
          <View style={styles.centerView}>
            <View style={styles.successView}>
              {/* <Image
                source={require(images.Payment_succeful_one_image)}
                style={styles.successImage}
              /> */}
              <LottieView
                source={require('../../assets/images/LottieAnimation/payment-success.json')}
                autoPlay
                loop={false}
                style={styles.successImage}
              />
              <Text style={styles.successText}>
                {t('Order Placed Successfully')}
              </Text>
            </View>
          </View>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  centerView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    elevation: 5, 
  },
  modalHeaderText:{
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000000',
    textAlign: 'center'
  },
  modalButton:{
    width: '90%',
    padding: 10,
    // borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 10,
    backgroundColor: '#2196F3',
    marginTop: 10,
    padding: 10,
    alignItems: 'center'
  },
  modalButtonText:{
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  successView: {
    width: '70%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  successImage: {
    width: 200,
    height: 200,
    marginBottom: 15,
  },
  successText: {
    fontSize: 16,
    color: 'green',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default PaymentModal;