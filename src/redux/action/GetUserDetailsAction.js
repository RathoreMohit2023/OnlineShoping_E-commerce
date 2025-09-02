import axios from 'axios';
import { GET_USERDETAILS_REQUEST, GET_USERDETAILS_SUCCESS, GET_USERDETAILS_FAILURE, LOGOUT } from '../actiontypes/GetUserDetailsActionTypes';
import { BASE_URL, UserInfo_Url } from '../NWConfig';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage

export const GetUserDetailsRequest = () => ({
  type: GET_USERDETAILS_REQUEST,
});

export const GetUserDetailsSuccess = (data) => ({
  type: GET_USERDETAILS_SUCCESS,
  payload: data,
});

export const GetUserDetailsFailure = (error) => ({
  type: GET_USERDETAILS_FAILURE,
  payload: error,
});

export const logout = () => ({
  type: LOGOUT,
});

export const Get_UserDetails_Action = (token) => {
  return async (dispatch) => {
    dispatch(GetUserDetailsRequest());
    try {
      // const token = await AsyncStorage.getItem('jwt_token');
      // console.log(token, 'token in action');
      if (token) {
        const api = axios.create({
          baseURL: BASE_URL,
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const response = await api.get(UserInfo_Url);
        // console.log(response.data, 'Response UserDetails');

        dispatch(GetUserDetailsSuccess(response.data));
        return (response.data);
      } else {
        dispatch(GetUserDetailsFailure('JWT Token not found'));
      }
    } catch (error) {
      console.error('Error fetching UserDetails:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetUserDetailsFailure(errorMessage));
    }
  };
};