import axios from 'axios';
import { FORGET_PASSWORD_REQUEST, FORGET_PASSWORD_SUCCESS, FORGET_PASSWORD_FAILURE } from '../actiontypes/ForgetPasswordActionTypes';
import { BASE_URL, Forget_Password_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const ForgetPasswordRequest = () => ({
  type: FORGET_PASSWORD_REQUEST,
});

export const ForgetPasswordSuccess = (data) => ({
  type: FORGET_PASSWORD_SUCCESS,
  payload: data,
});

export const ForgetPasswordFailure = (error) => ({
  type: FORGET_PASSWORD_FAILURE,
  payload: error,
});

export const Forget_Password_Action = (postData) => {
  return async (dispatch) => {
    dispatch(ForgetPasswordRequest());
  //  console.log(postData, 'posting data')
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };

      const response = await axios.post(BASE_URL + Forget_Password_Url, postData,{ headers });
    //   console.log(response.data, 'Response Forget password');

      dispatch(ForgetPasswordSuccess(response.data));
    } catch (error) {
      console.error('Error Forget Password:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(ForgetPasswordFailure(errorMessage));
    }
  };
};
