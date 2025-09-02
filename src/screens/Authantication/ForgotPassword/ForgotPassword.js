import React, { useState, useMemo } from "react";
import { Text, View, TouchableOpacity, Alert } from "react-native";
import { LoginScreenStyle } from '../../../styles';
import { SH, SF } from "../../../utils";
import { useTranslation } from 'react-i18next';
import { useTheme } from '@react-navigation/native';
import Input from "../../../components/commoncomponets/Input";
import Spacing from "../../../components/commoncomponets/Spacing";
import VectorIcon from "../../../components/commoncomponets/VectoreIcons";
import ConfirmationAlert from "../../../components/commoncomponets/ConfirmationAlert";
import { RouteName } from "../../../routes";
import { useSelector, useDispatch } from "react-redux";
import { Forget_Password_Action } from "../../../redux/action/ForgetPasswordAction";
import { Get_All_Customer_Action } from "../../../redux/action/GetAllCustomerAction";
import CommonLoader from "../../../components/commoncomponets/CommonLoader";

const ForgotPassword = (props) => {
  const { t } = useTranslation();
  const { Colors } = useTheme();
  const { navigation } = props;
  const LoginScreenStyles = useMemo(() => LoginScreenStyle(Colors), [Colors]);
  const [screenhide, setscreenhide] = useState(0);
  const [textInputName, setTextInputName] = useState('');
  const [alertOtpVisible, setAlertOtpVisible] = useState(false);
  const [alertOtpMessage, setAlertOtpMessage] = useState('');
  const [showNewPasswordFields, setShowNewPasswordFields] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [user, setUser] = useState('');
  const [secureTextEntryNewPassword, setSecureTextEntryNewPassword] = useState(true);
  const [secureTextEntryConfirmPassword, setSecureTextEntryConfirmPassword] = useState(true);
  const { AllCustomer, error, loading } = useSelector(state => state.allCustomerReducer) || {};
  const { ResetPassword } = useSelector(state => state.forgetPasswordReducer) || {};
  const dispatch = useDispatch();
  const OtpButton = () => {
    setscreenhide();
    navigation.goBack();
  };

  const handleArrowPress = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (emailRegex.test(textInputName)) {
      dispatch(Get_All_Customer_Action(textInputName)).then((response) => {
        if (response && response?.length > 0) {
          setUser(response)
          setShowNewPasswordFields(true);
        } else {
          Alert.alert(t("Email_not_found"), 'Please enter a valid email');
        }
      }).catch((error) => {
        Alert.alert("", t("Error_fetching_customer_data"));
      });
    } else {
      Alert.alert("", t("Please_enter_correct_email"));
    }
  };
  

  const handleResetPassword = () => {
    if (newPassword !== '' && confirmPassword !== '' && newPassword === confirmPassword) {
      const postData = {
        "email": textInputName,
        "new_password": newPassword,
        "confirm_password": confirmPassword
      };
      dispatch(Forget_Password_Action(postData));
      if (ResetPassword != '') {
        setAlertOtpVisible(true);
        setAlertOtpMessage(ResetPassword);
      }
    } else {
      Alert.alert("", t("Password_not_match"));
    }
  };

  return (
    <View style={LoginScreenStyles.forgetContainer}>
      {
        loading ? <CommonLoader/> :  
        <View>
          <Spacing space={SH(10)} />
          <View style={LoginScreenStyles.tabminview}>
            <TouchableOpacity onPress={() => navigation.navigate(RouteName.LOGIN_AND_REGISTRATION)} style={LoginScreenStyles.padH20}>
              <VectorIcon icon="Entypo" name="chevron-left" size={SF(30)} color={'#000000'} />
            </TouchableOpacity>
            <View style={[LoginScreenStyles.setforgettext, LoginScreenStyles.padH20]}>
              <Text style={LoginScreenStyles.forgettextset}>{t("Forgot_password_Label")}</Text>
            </View>

            {!showNewPasswordFields &&
              <View style={LoginScreenStyles.padH20forget}>
                <Input
                  placeholder={t("Enter_Your_Email")}
                  leftIcon={<VectorIcon icon="MaterialIcons" name="email" size={SF(25)} color={'#000000'} />}
                  value={textInputName}
                  onChangeText={(value) => { setTextInputName(value); }}
                />
              </View>
            }

            {showNewPasswordFields &&
              <>
                 <Text style={LoginScreenStyles.usernameText}>
                 Your username - ({user[0]?.username || 'N/A'})
                 </Text>

                <View style={LoginScreenStyles.padH20forget}>
                  <Input
                    placeholder={t("New_Password")}
                    leftIcon={<VectorIcon icon="MaterialIcons" name="lock" size={SF(25)} color={'#636363FF'} />}
                    secureTextEntry={secureTextEntryNewPassword}
                    value={newPassword}
                    onChangeText={(value) => { setNewPassword(value); }}
                    rightIcon={
                      <TouchableOpacity onPress={() => setSecureTextEntryNewPassword(!secureTextEntryNewPassword)}>
                        <VectorIcon
                          icon="MaterialIcons"
                          name={secureTextEntryNewPassword ? "visibility-off" : "visibility"}
                          size={SF(25)}
                          color={'#636363FF'}
                        />
                      </TouchableOpacity>
                    }
                  />
                </View>
                <Spacing />
                <View style={LoginScreenStyles.padH20forget}>
                  <Input
                    placeholder={t("Conform_Password")}
                    leftIcon={<VectorIcon icon="MaterialIcons" name="lock" size={SF(25)} color={'#636363FF'} />}
                    secureTextEntry={secureTextEntryConfirmPassword}
                    value={confirmPassword}
                    onChangeText={(value) => { setConfirmPassword(value); }}
                    rightIcon={
                      <TouchableOpacity onPress={() => setSecureTextEntryConfirmPassword(!secureTextEntryConfirmPassword)}>
                        <VectorIcon
                          icon="MaterialIcons"
                          name={secureTextEntryConfirmPassword ? "visibility-off" : "visibility"}
                          size={SF(25)}
                          color={'#636363FF'}
                        />
                      </TouchableOpacity>
                    }
                  />
                </View>

                <View style={[LoginScreenStyles.centerarrow, LoginScreenStyles.padH20]}>
                  <TouchableOpacity style={LoginScreenStyles.setpositionabsolute} onPress={handleResetPassword}>
                    <VectorIcon icon="AntDesign" name="arrowright" size={SF(25)} color={Colors.bgwhite} />
                  </TouchableOpacity>
                </View>
              </>
            }

            {!showNewPasswordFields &&
              <>
                <Spacing />
                <Text style={LoginScreenStyles.settextstyleforget}><Text style={LoginScreenStyles.starcolor}> * </Text>{t("Enter_a_valid_email_to_proceed_further")}</Text>
                <View style={[LoginScreenStyles.centerarrow, LoginScreenStyles.padH20]}>
                  <TouchableOpacity style={LoginScreenStyles.setpositionabsolute} onPress={handleArrowPress}>
                    <VectorIcon icon="AntDesign" name="arrowright" size={SF(25)} color={Colors.bgwhite} />
                  </TouchableOpacity>
                </View>
              </>
            }
          </View>

          <ConfirmationAlert
            iconVisible={true}
            message={alertOtpMessage}
            modalVisible={alertOtpVisible}
            setModalVisible={setAlertOtpVisible}
            onPress={() => { setAlertOtpVisible(!alertOtpVisible), OtpButton() }}
            buttonText={t("ok_Label")}
            buttonminview={LoginScreenStyles.centerBtn}
          />
        </View>
      }
    </View>
  );
};

export default ForgotPassword;
