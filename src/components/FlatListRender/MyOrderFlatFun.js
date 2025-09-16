import React, {useMemo, useState} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
} from 'react-native';
import {YourOrderScreenStyle} from '../../styles';
import {useTranslation} from 'react-i18next';
import {useNavigation, useTheme} from '@react-navigation/native';
import {SF} from '../../utils';
import ConfirmationAlert from '../commoncomponets/ConfirmationAlert';
import moment from 'moment';
import VectorIcon from '../commoncomponets/VectoreIcons';
import {RouteName} from '../../routes';
import {Delivery_Url} from '../../redux/NWConfig';
import images from '../../assets/images';
import {useDispatch} from 'react-redux';
import {Cancel_Order_Action} from '../../redux/action/CancelOrderAction';
import {Get_Order_Action} from '../../redux/action/GetOrderAction';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MyOrderFlatFun = props => {
  const {item, index, onPress} = props;
  const {t} = useTranslation();
  const {Colors} = useTheme();
  const YourOrderScreenStyles = useMemo(
    () => YourOrderScreenStyle(Colors),
    [Colors],
  );

  const [selectedOrderData, setSelectedOrderData] = useState(null);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVisible1, setAlertVisible1] = useState(false);
  const [alertMessage1, setAlertMessage1] = useState('');
  const [cancelOrder, setCancelOrder] = useState('');

  const statusIcons = {
    pending: {icon: 'MaterialIcons', name: 'hourglass-empty', color: 'gray'},
    processing: {icon: 'MaterialIcons', name: 'autorenew', color: '#DFC800FF'},
    completed: {icon: 'MaterialIcons', name: 'check-circle', color: 'green'},
    cancelled: {icon: 'MaterialIcons', name: 'cancel', color: 'red'},
    delivered: {icon: 'MaterialIcons', name: 'done-all', color: 'green'},
    refunded: {icon: 'MaterialIcons', name: 'refresh', color: 'orange'},
    failed: {icon: 'MaterialIcons', name: 'error', color: 'red'},
    'on-hold': {icon: 'MaterialIcons', name: 'pause-circle-filled', color: 'orange'},
};


  const handleStatusPress = item => {
    setSelectedOrderData(item);
    navigation.navigate(RouteName.ORDER_TAB_SCREEN, {
      orderData: selectedOrderData,
    });
  };

  const handelCancelOrder = id => {
    if (item.status === 'delivered' || item.status === 'completed') {
      setAlertMessage1(t('This_order_has_already_been_completed'));
      setAlertVisible1(true);
      return;
    }
    if (item.status === 'cancelled') {
      setAlertMessage1(t('This_order_has_already_been_cancelled'));
      setAlertVisible1(true);
      return;
    }

    setAlertMessage(t('Are_you_sure_you_want_to_cancel_this_order', '?'));
    setAlertVisible(true);
    setCancelOrder(id);
  };

  const onoknutton = async () => {
    try {
      if (cancelOrder && cancelOrder !== '') {
        await dispatch(Cancel_Order_Action(cancelOrder));

        const storedData = await AsyncStorage.getItem('User');
        if (storedData) {
          const data = JSON.parse(storedData);
          await dispatch(Get_Order_Action(data.id));
          setAlertMessage(t('Your_Order_has_been_cancelled'));
          setAlertVisible(true);
        } else {
          Alert.alert('', t('Failed_to_retrieve_user_data'));
        }
      } else {
        Alert.alert('', 'Invalid order ID.');
      }
    } catch (error) {
      console.error('Error during order cancellation:', error);
      Alert.alert('', t('Failed_to_cancel_order_Please_try_again'));
    }
  };

  const handelTrackOrder = item => {
    if (
      item.status === 'delivered' ||
      item.status === 'completed' ||
      item.status === 'cancelled'
    ) {
      setAlertMessage1(t('Tracking_not_available_for_this_order'));
      setAlertVisible1(true);
      return;
    }

    const key = 'tracking-id';
    const value = item?.meta_data[0]?.value[0]?.tracking_number;

    if (value) {
      const url = `${Delivery_Url}?${key}=${value}`;
      Linking.openURL(url).catch(err =>
        console.error('Failed to open URL:', err),
      );
    } else {
      setAlertMessage1(t('Product_not_shipped'));
      setAlertVisible1(true);
    }
  };

  const renderProductDetails = product => {
    const productName = product.name;
    const productImage = product.image?.src;
    const productPrice = product.total;
    const size = product.meta_data.find(meta => meta.key === 'pa_size');
    const color = product.meta_data.find(meta => meta.key === 'color');

   
  // // Only show size if it's available
  // let sizeDisplay = size ? `Size: ${size.display_value}` : null; 
  // // Only show color if it's available
  // let colorDisplay = color ? `Color: ${color.display_value}` : null;

    return (
      <View style={YourOrderScreenStyles.borderbottomview}>
        <View style={YourOrderScreenStyles.flexminviewset}>
          <View style={YourOrderScreenStyles.flexrowsettext}>
            <View>
              {productImage && (
                <Image
                  style={YourOrderScreenStyles.yourorderdata}
                  resizeMode="contain"
                  source={{uri: productImage}}
                />
              )}
            </View>
            <View style={YourOrderScreenStyles.priceflextext}>
              <View style={YourOrderScreenStyles.setwidth70}>
                <Text style={YourOrderScreenStyles.vadapavtextstyeleset}>
                  {productName}
                </Text>
                {size?.display_value && (
                  <Text style={YourOrderScreenStyles.vadapavtextstyeleset2}>
                    Size : {size.display_value}
                  </Text>
                )}
                {color?.display_value && (
                  <Text style={YourOrderScreenStyles.vadapavtextstyeleset2}>
                    Color : {color.display_value}
                  </Text>
                )}
              </View>
              <View>
                <Text style={YourOrderScreenStyles.vadapavtextstyeleset}>
                {item.currency_symbol} {productPrice}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={YourOrderScreenStyles.yoreorderstylebox}>
      {item.line_items.length === 1
        ? renderProductDetails(item.line_items[0])
        : item.line_items.map((product, index) => (
            <View key={index}>{renderProductDetails(product)}</View>
          ))}
      <View style={YourOrderScreenStyles.borderbottomviewtwo}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={YourOrderScreenStyles.setlistdataitems}>
            <Text style={YourOrderScreenStyles.setitemstext}>
              {t('Ordered_on')}
            </Text>
            <Text style={YourOrderScreenStyles.blacktitle}>
              {moment(item.date_modified).format('Do MMMM YYYY')}
            </Text>
            <Text style={YourOrderScreenStyles.OrderId}>
              Order id : {item.id}
            </Text>
            <Text style={YourOrderScreenStyles.OrderId}>
              Order Total : {item.currency_symbol} {item.total}
            </Text>
            {
              item.discount_total != 0 ? <Text style={YourOrderScreenStyles.OrderId}>
              Discount : {item.currency_symbol} {item.discount_total}
            </Text> : null
            }
            
          </View>
          {statusIcons[item.status] && (
            <View style={YourOrderScreenStyles.setlistdataitems}>
              <Text style={YourOrderScreenStyles.setitemstext}>
                {t('Ordered_Status')}
              </Text>
              <View style={YourOrderScreenStyles.flexreowdilevry}>
                <VectorIcon
                  icon={statusIcons[item.status].icon}
                  name={statusIcons[item.status].name}
                  color={statusIcons[item.status].color}
                  size={SF(16)}
                />
                <Text
                  style={
                    item.status === 'cancelled' || item.status === 'failed'
                      ? YourOrderScreenStyles.rejectedtextRedstyle
                      : YourOrderScreenStyles.rejectedtextstyle
                  }>
                  {t(item.status)}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {item.payment_method && (
        <View style={YourOrderScreenStyles.borderbottomviewtwo}>
          <View style={YourOrderScreenStyles.setlistdataitems}>
            <Text style={YourOrderScreenStyles.blacktitle}>
              Payment Method : {item.payment_method || 'N/A'}
            </Text>
            {item.payment_method !== 'Cash On Delivery' && (
              <Text style={YourOrderScreenStyles.blacktitle}>
                Transaction Id : {item.transaction_id || 'N/A'}
              </Text>
            )}
          </View>
        </View>
      )}

      {item.billing && (
        <View style={YourOrderScreenStyles.borderbottomviewtwo}>
          <View style={YourOrderScreenStyles.setlistdataitems}>
            <Text style={YourOrderScreenStyles.setitemstext}>
              {t('Delivery_Address')}
            </Text>
            <Text style={YourOrderScreenStyles.OrderId}>{item?.billing?.first_name} {item?.billing?.last_name}</Text>
            <Text style={YourOrderScreenStyles.blacktitle}>
              {item.billing.address_1} {item.billing.address_2}{' '}
              {item.billing.city} {item.billing.state} {item.billing.country}{' '}
              {item.billing.postcode}
            </Text>
          </View>
        </View>
      )}

      {item.meta_data.find(
        meta => meta.key === '_wc_shipment_tracking_items',
      ) && (
        <View style={YourOrderScreenStyles.borderbottomviewtwo}>
          <View style={YourOrderScreenStyles.setlistdataitems}>
            <Text style={YourOrderScreenStyles.blacktitle}>
              Courier Partner :{' '}
              {
                item.meta_data.find(
                  meta => meta.key === '_wc_shipment_tracking_items',
                ).value[0].tracking_provider
              }
            </Text>
            <Text style={YourOrderScreenStyles.blacktitle}>
              Tracking No :{' '}
              {
                item.meta_data.find(
                  meta => meta.key === '_wc_shipment_tracking_items',
                ).value[0].tracking_number
              }
            </Text>
          </View>
        </View>
      )}

     {
      item.status !== 'cancelled' && 
      <View style={YourOrderScreenStyles.flexrowsettextrejected}>
      {item.status !== 'delivered' && item.status !== 'completed' ? (
        <TouchableOpacity
          style={YourOrderScreenStyles.setflexitemview}
          onPress={() => handelCancelOrder(item.id)}>
          <VectorIcon
            icon="MaterialIcons"
            name="cancel"
            color={Colors.text_red}
            size={SF(20)}
          />
          <Text style={YourOrderScreenStyles.rejectedtextstyle2}>
            {t('Cancel_Order')}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={YourOrderScreenStyles.setflexitemview}
          onPress={() => Alert.alert('', 'Order delivered...')}
          disabled={true} 
        >
          <VectorIcon
            icon="MaterialIcons"
            name="cancel"
            color={Colors.text_red}
            size={SF(20)}
          />
          <Text style={YourOrderScreenStyles.rejectedtextstyle2}>
            {t('Cancel_Order')}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={YourOrderScreenStyles.setflexitemview}
        onPress={() => handelTrackOrder(item)}
        disabled={
          item.status === 'delivered' ||
          item.status === 'completed' ||
          item.status === 'cancelled'
        }>
        <VectorIcon
          icon="FontAwesome5"
          name="shipping-fast"
          color={Colors.green_color}
          size={SF(20)}
        />
        <Text style={YourOrderScreenStyles.rejectedtextstyle}>
          {t('Track_Order')}
        </Text>
      </TouchableOpacity>
    </View>

     }
      <ConfirmationAlert
        message={alertMessage}
        modalVisible={alertVisible}
        setModalVisible={setAlertVisible}
        onPressCancel={() => setAlertVisible(!alertVisible)}
        onPress={() => {
          setAlertVisible(!alertVisible);
          onoknutton();
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Yes')}
        animationIcon={true}
        source={images.CancelAnimation}
      />
      <ConfirmationAlert
        message={alertMessage1}
        modalVisible={alertVisible1}
        setModalVisible={setAlertVisible1}
        onPressCancel={() => setAlertVisible1(!alertVisible1)}
        onPress={() => {
          setAlertVisible1(!alertVisible1);
        }}
        cancelButtonText={t('Cancel_Button')}
        buttonText={t('Ok')}
      />
    </View>
  );
};

export default MyOrderFlatFun;
