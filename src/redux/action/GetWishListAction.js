import axios from 'axios';
import { GET_WISHLIST_REQUEST, GET_WISHLIST_SUCCESS, GET_WISHLIST_FAILURE } from '../actiontypes/GetWishlistActionTypes';
import { BASE_URL, Get_Wishlist_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64
import AsyncStorage from '@react-native-async-storage/async-storage';

export const GetWishlistRequest = () => ({
  type: GET_WISHLIST_REQUEST,
});

export const GetWishlistSuccess = (data) => ({
  type: GET_WISHLIST_SUCCESS,
  payload: data,
});

export const GetWishlistFailure = (error) => ({
  type: GET_WISHLIST_FAILURE,
  payload: error,
});

export const Get_Wishlist_Action = (id) => {
  return async (dispatch) => {
    dispatch(GetWishlistRequest());
    
    try {
      const token = await AsyncStorage.getItem('token');
      const newtoken = JSON.parse(token);
      // console.log(newtoken, 's')
      const headers = {
        Authorization: `Bearer ${newtoken}`,
      };
  
        const response = await axios.get(BASE_URL + Get_Wishlist_Url, { headers });
        // console.log(response.data, 'Response');
  
        dispatch(GetWishlistSuccess(response.data));
      } catch (error) {
        console.error('Error getting wishlist:', error.response ? error.response.data : error.message);
  
        const errorMessage = error.response
          ? error.response.data.message || error.message
          : error.message;
  
        dispatch(GetWishlistFailure(errorMessage));
      }
  };
};
