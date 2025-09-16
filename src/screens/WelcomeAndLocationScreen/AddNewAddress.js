import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { RouteName } from '../../routes';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Spacing from '../../components/commoncomponets/Spacing';
import AppHeader from '../../components/commoncomponets/AppHeader';
import ConfirmationAlert from '../../components/commoncomponets/ConfirmationAlert';
import { useDispatch, useSelector } from 'react-redux';
import { Post_Address_Action } from '../../redux/action/CreateAddressAction';
import { Get_Address_Action } from '../../redux/action/GetAdressAction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import images from '../../assets/images';


const AddNewAddress = (props) => {
  const { navigation } = props;
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const [data, setData] = useState('')
  const { Add } = useSelector(state => state.getAddressReducer) || {};
  // State for managing input values
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [company, setCompany] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
 const dispatch = useDispatch();

 useEffect(() => {
  if (Add) {
    setData(Add);

    if (Add?.id) {
      setEmail(Add?.email)
      setPhone(Add?.billing?.phone)
      setUsername(Add?.username)
      setFirstName(Add?.first_name)
      setLastName(Add?.last_name)
      setAddress1(Add?.billing?.address_1)
      setAddress2(Add?.billing?.address_2)
      setCity(Add?.billing?.city)
      setState(Add?.billing?.state)
      setPostcode(Add?.billing?.postcode)
      setCountry(Add?.billing?.country)
    }
  }
}, []); // Only run once on component mount
 const onoknutton = () =>{
  navigation.goBack();
 }
  // Function to handle form submission
  const handleSubmit =  async() => {
    const data = {
      email: email,
      first_name: firstName,
      last_name: lastName,
      username : username,
      billing: {
        first_name: firstName,
        last_name: lastName,
        company: company,
        address_1: address1,
        address_2: address2,
        city: city,
        state: state,
        postcode: postcode,
        country: country,
        email: email,
        phone: phone,
      },
      shipping: {
        first_name: firstName,
        last_name: lastName,
        company: company,
        address_1: address1,
        address_2: address2,
        city: city,
        state: state,
        postcode: postcode,
        country: country,
        phone: phone,
      },
    };

    if (email) {
      data.shipping = data.billing;
    }

   dispatch(Post_Address_Action(data))
   const storedData = await AsyncStorage.getItem('User');
   const stringID = JSON.parse(storedData);
   const id = stringID.id;
    dispatch(Get_Address_Action(id));
    setAlertMessage("Address Updated Successfully")
    setAlertVisible(true)
  
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgwhite} />
      <Spacing />
      <AppHeader
        Iconname={true}
        headerTitle={t('UPDATE_ADDRESS')}
        onPress={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
          {/* Form Input Fields */}
          <View style={styles.labelView}>
          <Text style={styles.addressLabel}>{t('Contact_Details')}</Text>
          </View>
          <View style={styles.formSection}>
            <TextInput
              onChangeText={setEmail}
              value={email}
              placeholder={t('Email')}
              style={[styles.input, props.style]}
              placeholderTextColor="#7E7E7ED1"
            />
          </View>
          <View style={styles.formSection}>
            <TextInput
              onChangeText={setPhone}
              value={phone}
              placeholder={t('Mobile')}
              style={[styles.input, props.style]}
              placeholderTextColor="#7E7E7ED1"
            />
          </View>

          {/* Billing Address */}
          <View style={styles.addressSection}>
          <View style={styles.labelView}>
            <Text style={styles.addressLabel}>{t('Address')}</Text>
            </View>
            <Spacing />
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setFirstName}
                value={firstName.charAt(0).toUpperCase() + firstName.slice(1)}
                placeholder={t('First_Name')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setLastName}
                value={lastName.charAt(0).toUpperCase() + lastName.slice(1)}
                placeholder={t('Last_Name')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setUsername}
                value={username}
                placeholder={t('Username')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setAddress1}
                value={address1.charAt(0).toUpperCase() + address1.slice(1)}
                placeholder={t('Address_line_1')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setAddress2}
                value={address2.charAt(0).toUpperCase() + address2.slice(1)}
                placeholder={t('Address_line_2')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setCity}
                value={city.charAt(0).toUpperCase() + city.slice(1)}
                placeholder={t('City')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setState}
                value={state.charAt(0).toUpperCase() + state.slice(1)}
                placeholder={t('State')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setPostcode}
                value={postcode}
                placeholder={t('Post_Code')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
            <View style={styles.formSection}>
              <TextInput
                onChangeText={setCountry}
                value={country.charAt(0).toUpperCase() + country.slice(1)}
                placeholder={t('Country')}
                style={[styles.input, props.style]}
                placeholderTextColor="#7E7E7ED1"
              />
            </View>
          </View>
          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>{t('UPDATE_ADDRESS')}</Text>
          </TouchableOpacity>
      </ScrollView>
      <ConfirmationAlert
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPressCancel={() => {setAlertVisible(!alertVisible), onoknutton()}}
        onPress={() => {
          setAlertVisible(!alertVisible), onoknutton();
        }}
        cancelButtonText={t('Continue')}
        buttonText={t('Ok')}
        animationIcon={true}
        source={images.loginsuccessful}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Use flex to fill the screen
    backgroundColor: 'white',
  },
  scrollContainer: {
    padding: 20,
  },

  formSection: {
    marginVertical: 8,
  },
  addressSection: {
    marginBottom: 20,
  },
  addressLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#000000',
  },
  button: {
    backgroundColor: '#2196F3', // Default button color
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  input: {
    fontSize: 14, // Set your desired font size for the input text
    borderWidth: 1, // Set border width
    borderColor: '#ccc', // Set border color
    padding: 10, // Adjust padding as needed
    borderRadius: 5, // Add rounded corners (optional)
    backgroundColor: 'white', // Set background color to white
    color : '#000000'
  },
  labelView :{
    backgroundColor : '#E7E7E79F',
    padding : 10
  }
});

export default AddNewAddress;
