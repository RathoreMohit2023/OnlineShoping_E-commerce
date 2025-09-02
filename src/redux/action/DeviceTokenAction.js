import axios from 'axios';
import { DEVICE_TOKEN_REQUEST, DEVICE_TOKEN_SUCCESS, DEVICE_TOKEN_FAILURE } from '../actiontypes/DeviceTokenActionTypes';
import { BASE_URL, Device_Token_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const DeviceTokenRequest = () => ({
  type: DEVICE_TOKEN_REQUEST,
});

export const DeviceTokenSuccess = (data) => ({
  type: DEVICE_TOKEN_SUCCESS,
  payload: data,
});

export const DeviceTokenFailure = (error) => ({
  type: DEVICE_TOKEN_FAILURE,
  payload: error,
});

export const Device_Token_Action = (postData) => {
  return async (dispatch) => {
    dispatch(DeviceTokenRequest());
    // console.log(postData, 'postdata token')
    try {

      const headers = {
        'Content-Type': 'application/json'
      };

      const response = await axios.post(BASE_URL + Device_Token_Url, postData,{ headers });
      // console.log(response.data, 'Response Post device token');

      dispatch(DeviceTokenSuccess(response.data));
    } catch (error) {
      console.error('Error posting device token :', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(DeviceTokenFailure(errorMessage));
    }
  };
};
