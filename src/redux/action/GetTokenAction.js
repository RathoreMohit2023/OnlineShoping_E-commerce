import axios from 'axios';
import { GET_TOKEN_REQUEST, GET_TOKEN_SUCCESS, GET_TOKEN_FAILURE } from '../actiontypes/GetTokenActionTypes';
import { BASE_URL, Get_Token_Url } from '../NWConfig';
import { Get_UserDetails_Action } from './GetUserDetailsAction';
import { Alert } from 'react-native';

export const GetTokenRequest = () => ({
  type: GET_TOKEN_REQUEST,
});

export const GetTokenSuccess = (data) => ({
  type: GET_TOKEN_SUCCESS,
  payload: data,
});

export const GetTokenFailure = (error) => ({
  type: GET_TOKEN_FAILURE,
  payload: error,
});

export const Get_Token_Action = (postData) => {
  return async (dispatch) => {
    dispatch(GetTokenRequest());
    try {
      
      const response = await axios.post(BASE_URL + Get_Token_Url, postData );
      // console.log(response.data, 'Response Token');
     
       if (response.data) {
        const token = response.data.token;
        // console.log(token, 'token sent')
        dispatch(Get_UserDetails_Action(token));
       }
      dispatch(GetTokenSuccess(response.data));
      return(response.data);
    } catch (error) {
     Alert.alert("Invalid Credential")
      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;
      dispatch(GetTokenFailure(errorMessage));
    }
  };
};