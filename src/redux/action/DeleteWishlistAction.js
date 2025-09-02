import axios from 'axios';
import { DELETE_WISHLIST_REQUEST, DELETE_WISHLIST_SUCCESS, DELETE_WISHLIST_FAILURE } from '../actiontypes/DeletewishlistActionTypes';
import { BASE_URL, Delete_Wishlist_Url } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const DeleteWishlistRequest = () => ({
  type: DELETE_WISHLIST_REQUEST,
});

export const DeleteWishlistSuccess = (data) => ({
  type: DELETE_WISHLIST_SUCCESS,
  payload: data,
});

export const DeleteWishlistFailure = (error) => ({
  type: DELETE_WISHLIST_FAILURE,
  payload: error,
});

export const Delete_Wishlist_Action = (postData) => {
  return async (dispatch) => {
    dispatch(DeleteWishlistRequest());
    try {
        // console.log(postData, 'postdata')
        const token = await AsyncStorage.getItem('token');
        const newtoken = JSON.parse(token)
        // console.log(newtoken, 'newtoken')
        const headers = {
          'Authorization': `Bearer ${newtoken}`,
        };

        const response = await axios.delete(BASE_URL + Delete_Wishlist_Url, {
            headers,
            data: postData,  // Correct way to pass the request body for DELETE
          });
      console.log(response.data, 'Response delete cart');

      dispatch(DeleteWishlistSuccess(response.data));
      if (response.data) {
        return (response.data)
      }
    } catch (error) {
      console.error('Error delete cart item:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(DeleteWishlistFailure(errorMessage));
    }
  };
};
