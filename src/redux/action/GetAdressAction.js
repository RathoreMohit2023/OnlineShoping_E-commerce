import axios from 'axios';
import { GET_ADDRESS_REQUEST, GET_ADDRESS_SUCCESS, GET_ADDRESS_FAILURE,CLEAR_ADD_ADDRESS } from '../actiontypes/GetAddressActionTypes';
import { BASE_URL, Get_Address_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 
import AsyncStorage from '@react-native-async-storage/async-storage';


export const GetAddressRequest = () => ({
  type: GET_ADDRESS_REQUEST,
});

export const GetAddressSuccess = (data) => ({
  type: GET_ADDRESS_SUCCESS,
  payload: data,
});

export const GetAddressFailure = (error) => ({
  type: GET_ADDRESS_FAILURE,
  payload: error,
});

export const clearAddAddressAction = () => ({
  type: CLEAR_ADD_ADDRESS,
});

export const Get_Address_Action = (id) => {
  return async (dispatch) => {
    dispatch(GetAddressRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };
      const response = await axios.get(BASE_URL + Get_Address_Url + id,{ headers });
      // console.log(id, 'id in adress')
      // console.log(response.data, 'Response Get Adresss 11111');

      dispatch(GetAddressSuccess(response.data));
      return(response.data);
    } catch (error) {
      console.error('Error fetching Address:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetAddressFailure(errorMessage));
    }
  };
};