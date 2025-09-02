import React, {useState, useEffect, useMemo} from 'react';
import {
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert, // Use Switch for checkbox functionality
} from 'react-native';
import {ConfirmLocationStyle} from '../../styles';
import {RouteName} from '../../routes';
import {Colors, SF, SH} from '../../utils';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@react-navigation/native';
import Spacing from '../../components/commoncomponets/Spacing';
import AppHeader from '../../components/commoncomponets/AppHeader';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Get_Address_Action} from '../../redux/action/GetAdressAction';
import CommonLoader from '../../components/commoncomponets/CommonLoader';

const EditLocationScreen = props => {
  const {navigation} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const ConfirmLocationStyles = useMemo(
    () => ConfirmLocationStyle(Colors),
    [Colors],
  );
  const {Add, loading} = useSelector(state => state.getAddressReducer) || {};
  const [search, setSearch] = useState();
  const [isChecked, setIsChecked] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('User');
        if (storedData) {
          const data = JSON.parse(storedData);
          dispatch(Get_Address_Action(data.id));
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);
  return (
    <>
      {loading ? (
        <CommonLoader />
      ) : (
        <View style={ConfirmLocationStyles.minstyleviewphotograpgys}>
          <StatusBar barStyle="dark-content" backgroundColor={Colors.bgwhite} />
          <Spacing />
          <AppHeader
            Iconname={true}
            headerTitle={t('Delivery_Location_Label')}
            onPress={() => navigation.goBack()}
          />
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={ConfirmLocationStyles.contentContainerStyle}
            showsVerticalScrollIndicator={false}
            >
            <KeyboardAvoidingView enabled>
              <View style={ConfirmLocationStyles.minflexview}>
                <View style={ConfirmLocationStyles.modalView}>
                  {/* <TouchableOpacity
                style={styles.addressView}
                onPress={() => navigation.navigate(RouteName.ADD_NEW_ADDRESS)}>
                <Text style={styles.addressText}>ADD NEW ADDRESS</Text>
              </TouchableOpacity> */}
                  {/* <Input
                placeholder={t("Search_Location_Label")}
                value={search}
                onChangeText={(searchInput) => setSearch(searchInput)}
                containerStyle={ConfirmLocationStyles.containerStyle}
                leftIcon={<VectoreIcons icon="AntDesign" name={"search1"} size={SF(20)} />}
              /> */}
                  {/* <Spacing space={SH(20)} /> */}
                  {/* <TouchableOpacity
                style={ConfirmLocationStyles.flexrowsetlocationmap}
                onPress={() =>
                  navigation.navigate(RouteName.CONFORMLOCATION_SET)
                }>
                <View>
                  <VectoreIcons
                    icon="Ionicons"
                    name="locate-sharp"
                    size={SF(26)}
                    color={'#000000'}
                  />
                </View>
                <View style={ConfirmLocationStyles.setmarginleftgps}>
                  <Text style={ConfirmLocationStyles.cureentlocationtext}>
                    {t('Current_Location_label')}
                  </Text>
                  <Text style={ConfirmLocationStyles.usingtextlocation}>
                    {t('Using_GPS_Label')}
                  </Text>
                </View>
              </TouchableOpacity> */}
                  {/* <Spacing space={SH(20)} /> */}
                  {Add && Add != null && Add != '' ? (
                    <View style={{flexDirection: 'row'}}>
                      {Add && Add != null && Add != '' ? (
                        <View style={styles.checkboxContainer}>
                          <Switch
                            value={isChecked}
                            onValueChange={() => setIsChecked(!isChecked)}
                          />
                        </View>
                      ) : null}

                      <View>
                        <Text style={styles.addressText}>
                          {Add?.first_name} {Add?.last_name}
                        </Text>
                        <Text style={styles.addressText}>
                          {Add?.billing?.address_1} {Add?.billing?.address_2}
                        </Text>
                        <Text style={styles.addressText}>
                          {Add?.billing?.city} {Add?.billing?.state}{' '}
                          {Add?.billing?.country} {Add?.billing?.postcode}
                        </Text>
                        {Add && Add != null && Add?.billing?.phone ? (
                          <Text style={styles.addressText}>
                            Mobile : {Add?.billing?.phone}
                          </Text>
                        ) : null}

                        <Spacing space={SH(20)} />
                      </View>
                    </View>
                  ) : (
                    <View style={styles.addressNot}>
                      <Text>Address not available</Text>
                      <Spacing space={SH(20)} />
                    </View>
                  )}

                  <TouchableOpacity
                    style={styles.addressView}
                    onPress={() =>
                      navigation.navigate(RouteName.ADD_NEW_ADDRESS)
                    }>
                    <Text style={styles.addressText}>
                      {t('UPDATE_ADDRESS')}
                    </Text>
                  </TouchableOpacity>

                  <Spacing space={SH(20)} />
                </View>
              </View>
            </KeyboardAvoidingView>
          </ScrollView>
          {isChecked ? (
            <TouchableOpacity
              style={styles.continueButton}
              onPress={() => navigation.navigate(RouteName.HOME_SCREEN)}>
              <Text style={styles.buttonText}>{t('Continue')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </>
  );
};

export default EditLocationScreen;

const styles = StyleSheet.create({
  addressView: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    padding: 5,
    borderRadius: 5,
  },
  addressText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkboxLabel: {
    marginLeft: 10,
    fontSize: 16,
  },
  continueButton: {
    margin: 10,
    backgroundColor: '#2196F3', // Button color
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addressNot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
