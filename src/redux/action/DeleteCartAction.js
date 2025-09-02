import axios from 'axios';
import { DELETE_CART_REQUEST, DELETE_CART_SUCCESS, DELETE_CART_FAILURE } from '../actiontypes/DeleteCartActionTypes';
import { BASE_URL, Delete_Cart_Url } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const DeleteCartRequest = () => ({
  type: DELETE_CART_REQUEST,
});

export const DeleteCartSuccess = (data) => ({
  type: DELETE_CART_SUCCESS,
  payload: data,
});

export const DeleteCartFailure = (error) => ({
  type: DELETE_CART_FAILURE,
  payload: error,
});

export const Delete_Cart_Action = (postData) => {
  return async (dispatch) => {
    dispatch(DeleteCartRequest());
    try {
        // console.log(postData, 'postdata')
        const token = await AsyncStorage.getItem('token');
        const newtoken = JSON.parse(token)
        // console.log(newtoken, 'newtoken')
        const headers = {
          'Authorization': `Bearer ${newtoken}`,
        };

        const response = await axios.delete(BASE_URL + Delete_Cart_Url, {
            headers,
            data: postData,  // Correct way to pass the request body for DELETE
          });
      // console.log(response.data, 'Response delete cart');

      dispatch(DeleteCartSuccess(response.data));
      if (response.data) {
        return (response.data)
      }
    } catch (error) {
      console.error('Error delete cart item:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(DeleteCartFailure(errorMessage));
    }
  };
};
