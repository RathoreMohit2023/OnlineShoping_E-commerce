import axios from 'axios';
import {
  CLEAR_CART_REQUEST,
  CLEAR_CART_SUCCESS,
  CLEAR_CART_FAILURE,
} from '../actiontypes/ClearCartActionTypes';
import {BASE_URL, Clear_Cart_Url} from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ClearCartRequest = () => ({
  type: CLEAR_CART_REQUEST,
});

export const ClearCartSuccess = data => ({
  type: CLEAR_CART_SUCCESS,
  payload: data,
});

export const ClearCartFailure = error => ({
  type: CLEAR_CART_FAILURE,
  payload: error,
});

export const Clear_Cart_Action = () => {
  return async dispatch => {
    dispatch(ClearCartRequest());
    try {
      const token = await AsyncStorage.getItem('token');
      const newtoken = JSON.parse(token);
      // console.log(newtoken, '-> token for clear cart');
      const headers = {
        Authorization: `Bearer ${newtoken}`,
      };

      const response = await axios.post(BASE_URL + Clear_Cart_Url, {},{headers});
      // console.log(response.data, 'Response Clear cart');

      dispatch(ClearCartSuccess(response.data));
      if (response.data) {
        return response.data;
      }
    } catch (error) {
      console.error(
        'Error Clear cart item:',
        error.response ? error.response.data : error.message,
      );

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(ClearCartFailure(errorMessage));
    }
  };
};
