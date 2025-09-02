import axios from 'axios';
import { CHECK_USER_REQUEST, CHECK_USER_SUCCESS, CHECK_USER_FAILURE } from '../actiontypes/CheckUserActionTypes';
import { BASE_URL, UserInfo_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const CheckUserRequest = () => ({
  type: CHECK_USER_REQUEST,
});

export const CheckUserSuccess = (data) => ({
  type: CHECK_USER_SUCCESS,
  payload: data,
});

export const CheckUserFailure = (error) => ({
  type: CHECK_USER_FAILURE,
  payload: error,
});

export const Check_User_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CheckUserRequest());
  //  console.log(postData, 'posting data')
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };

      const response = await axios.post(BASE_URL + UserInfo_Url, postData,{ headers });
      // console.log(response.data, 'Response Check User');
      if (response) {
      return(response.data);
      }
      dispatch(CheckUserSuccess(response.data));
    } catch (error) {
      console.error('Error Forget Password:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CheckUserFailure(errorMessage));
    }
  };
};
