import axios from 'axios';
import { CREATE_WISHLIST_REQUEST, CREATE_WISHLIST_SUCCESS, CREATE_WISHLIST_FAILURE } from '../actiontypes/CreateWishListActionTypes';
import { BASE_URL, Create_Wishlist_Url, Username, Password } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CreateWishlistRequest = () => ({
  type: CREATE_WISHLIST_REQUEST,
});

export const CreateWishlistSuccess = (data) => ({
  type: CREATE_WISHLIST_SUCCESS,
  payload: data,
});

export const CreateWishlistFailure = (error) => ({
  type: CREATE_WISHLIST_FAILURE,
  payload: error,
});

export const Create_Wishlist_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CreateWishlistRequest());
    try {
      const token = await AsyncStorage.getItem('token');
      const newtoken = JSON.parse(token);
      // console.log(newtoken, '-> token for Add Wishlist');
      const headers = {
        Authorization: `Bearer ${newtoken}`,
      };

      const response = await axios.post(BASE_URL + Create_Wishlist_Url, postData,{ headers });
      // console.log(response.data, 'Response create Wishlist');

      dispatch(CreateWishlistSuccess(response.data));
    if (response.data) {
      return response.data;
    }
    } catch (error) {
      // console.error('Error create Wishlist:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CreateWishlistFailure(errorMessage));
      if (error) {
        return error.response.data;
      }
    }
  };
};
