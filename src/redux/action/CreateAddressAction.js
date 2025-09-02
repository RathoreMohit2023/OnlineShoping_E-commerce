import axios from 'axios';
import { POST_ADDRESS_REQUEST, POST_ADDRESS_SUCCESS, POST_ADDRESS_FAILURE } from '../actiontypes/CreateAddressActionTypes';
import { BASE_URL, Create_Address_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 
import AsyncStorage from '@react-native-async-storage/async-storage';


export const PostAddressRequest = () => ({
  type: POST_ADDRESS_REQUEST,
});

export const PostAddressSuccess = (data) => ({
  type: POST_ADDRESS_SUCCESS,
  payload: data,
});

export const PostAddressFailure = (error) => ({
  type: POST_ADDRESS_FAILURE,
  payload: error,
});

export const Post_Address_Action = (postData) => {
  return async (dispatch) => {
    dispatch(PostAddressRequest());
  //  console.log(postData, 'posting data')
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 
      const storedData = await AsyncStorage.getItem('User');
      const data = JSON.parse(storedData);
      const id = data.id;
    //  console.log(id, 'iddd')
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };

      const response = await axios.put(BASE_URL + Create_Address_Url + id, postData,{ headers });
      // console.log(response.data, 'Response Adresss');

      dispatch(PostAddressSuccess(response.data));
    } catch (error) {
      console.error('Error Updating Adresss:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(PostAddressFailure(errorMessage));
    }
  };
};