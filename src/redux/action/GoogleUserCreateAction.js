import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CREATE_GOOGLE_USER_REQUEST, CREATE_GOOGLE_USER_SUCCESS, CREATE_GOOGLE_USER_FAILURE } from '../actiontypes/GoogleUserCreateActionTypes';
import { BASE_URL, Google_User_Create} from '../NWConfig';

export const GoogleUserCreateRequest = () => ({
  type: CREATE_GOOGLE_USER_REQUEST,
});

export const GoogleUserCreateSuccess = (data) => ({
  type: CREATE_GOOGLE_USER_SUCCESS,
  payload: data,
});

export const GoogleUserCreateFailure = (error) => ({
  type: CREATE_GOOGLE_USER_FAILURE,
  payload: error,
});

export const Google_User_Create_Action = (postData) => {
  return async (dispatch) => {
    dispatch(GoogleUserCreateRequest());
    try {
  
      const headers = {
        'Content-Type': 'application/json'
      };
  
      const response = await axios.post(BASE_URL + Google_User_Create, postData, { headers });
      console.log(response.data, 'Google user created');

      await AsyncStorage.setItem('SignUpData', JSON.stringify(response.data));

      dispatch(GoogleUserCreateSuccess(response.data));
      return response.data;
    } catch (error) {
      console.error('Error Google Customer:', error.response ? error.response.data : error.message);
      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GoogleUserCreateFailure(errorMessage));
    }
  };
};
