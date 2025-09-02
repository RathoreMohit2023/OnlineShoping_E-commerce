import axios from 'axios';
import {
  Cart_REQUEST,
  Cart_SUCCESS,
  Cart_FAILURE,
} from '../actiontypes/CartActionTypes';
import {BASE_URL, Add_To_Cart_Url} from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartRequest = () => ({
  type: Cart_REQUEST,
});

export const cartSuccess = data => ({
  type: Cart_SUCCESS,
  payload: data,
});

export const Cartfailure = error => ({
  type: Cart_FAILURE,
  payload: error,
});

export const Cart_Action = (postData) => {
  return async dispatch => {
    dispatch(CartRequest());
    // console.log(postData, 'posting cart data in action');
    try {
      const token = await AsyncStorage.getItem('token');
      const newtoken = JSON.parse(token)
      const headers = {
        'Authorization': `Bearer ${newtoken}`,
      };
      const response = await axios.post(`${BASE_URL}${Add_To_Cart_Url}`, postData, {
        headers,
      });
      // console.log(response.data, 'Response Add To Cart');

      dispatch(cartSuccess(response.data));
      if (response.data) {
        return (response.data)
      }
    } catch (error) {
      console.error(
        'Error Add To Cart:',
        error.response ? error.response.data : error.message,
      );

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(Cartfailure(errorMessage));
    }
  };
};
