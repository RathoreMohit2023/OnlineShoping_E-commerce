import axios from 'axios';
import {
  Cancel_Order_REQUEST,
  Cancel_Order_SUCCESS,
  Cancel_Order_FAILURE,
} from '../actiontypes/CancelOrderActionTypes';
import {BASE_URL, Cancel_Order_Url, Username, Password} from '../NWConfig';
import {Base64} from 'js-base64';

export const CancelOrderRequest = () => ({
  type: Cancel_Order_REQUEST,
});

export const CancelOrderSuccess = data => ({
  type: Cancel_Order_SUCCESS,
  payload: data,
});

export const CancelOrderfailure = error => ({
  type: Cancel_Order_FAILURE,
  payload: error,
});

export const Cancel_Order_Action = id => {
  return async dispatch => {
    dispatch(CancelOrderRequest());
    //  console.log(postData, 'posting Cancel order action')
    const postData = {
      status: 'cancelled',
    };
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);

      const headers = {
        Authorization: `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json',
      };

      const response = await axios.post(
        BASE_URL + Cancel_Order_Url + id,
        postData,
        {headers},
      );
    //   console.log(response.data, 'Response cancel order');

      dispatch(CancelOrderSuccess(response.data));
    } catch (error) {
      console.error(
        'Error Cancelling Order:',
        error.response ? error.response.data : error.message,
      );

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CancelOrderfailure(errorMessage));
    }
  };
};
