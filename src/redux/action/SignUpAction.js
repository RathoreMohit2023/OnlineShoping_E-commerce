import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SIGN_UP_REQUEST, SIGN_UP_SUCCESS, SIGN_UP_FAILURE } from '../actiontypes/SignUpActiontypes';
import { BASE_URL, Create_User_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 
import { Alert } from 'react-native';

export const CreateUserRequest = () => ({
  type: SIGN_UP_REQUEST,
});

export const CreateUserSuccess = (data) => ({
  type: SIGN_UP_SUCCESS,
  payload: data,
});

export const CreateUserFailure = (error) => ({
  type: SIGN_UP_FAILURE,
  payload: error,
});

export const Create_User_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CreateUserRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 
  
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };
  
      const response = await axios.post(BASE_URL + Create_User_Url, postData, { headers });
      console.log(response.data, 'Response user created');

      // Store response data in AsyncStorage
      await AsyncStorage.setItem('SignUpData', JSON.stringify(response.data));

      dispatch(CreateUserSuccess(response.data));
      return response.data;
    } catch (error) {
      console.error('Error Creating Customer:', error.response ? error.response.data : error.message);
      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CreateUserFailure(errorMessage));
    }
  };
};
