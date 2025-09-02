import axios from 'axios';
import { GET_CART_REQUEST, GET_CART_SUCCESS, GET_CART_FAILURE,CLEAR_CART } from '../actiontypes/GetCartActionTypes';
import { BASE_URL, Get_Cart_Url } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const GetCartRequest = () => ({
  type: GET_CART_REQUEST,
});

export const GetCartSuccess = (data) => ({
  type: GET_CART_SUCCESS,
  payload: data,
});

export const GetCartFailure = (error) => ({
  type: GET_CART_FAILURE,
  payload: error,
});

export const CleanCartAction = () => ({
  type: CLEAR_CART
});

export const Get_Cart_Action = () => {
  return async (dispatch) => {
    dispatch(GetCartRequest());

    try {
        const token = await AsyncStorage.getItem('token');
        const newtoken = JSON.parse(token)
  // console.log(newtoken, 'newtokennewtoken')
        const headers = {
          'Authorization': `Bearer ${newtoken}`,
        };

      const response = await axios.get(BASE_URL + Get_Cart_Url, { headers });
      // console.log(response.data, 'Response get cart');

      dispatch(GetCartSuccess(response.data));
    } catch (error) {
      // console.error('Error fetching cart item:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetCartFailure(errorMessage));
    }
  };
};
