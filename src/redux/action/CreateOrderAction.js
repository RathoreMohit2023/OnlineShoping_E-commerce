import axios from 'axios';
import { CREATE_ORDER_REQUEST, CREATE_ORDER_SUCCESS, CREATE_ORDER_FAILURE } from '../actiontypes/CreateOrderActionTypes';
import { BASE_URL, Create_Order_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const CreateOrderRequest = () => ({
  type: CREATE_ORDER_REQUEST,
});

export const CreateOrderSuccess = (data) => ({
  type: CREATE_ORDER_SUCCESS,
  payload: data,
});

export const CreateOrderFailure = (error) => ({
  type: CREATE_ORDER_FAILURE,
  payload: error,
});

export const Create_Order_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CreateOrderRequest());
  //  console.log(postData, 'posting order')
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };

      const response = await axios.post(BASE_URL + Create_Order_Url, postData,{ headers });
      // console.log(response.data, 'Response order');

      dispatch(CreateOrderSuccess(response.data));
    } catch (error) {
      console.error('Error fetching CATEGORY:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CreateOrderFailure(errorMessage));
    }
  };
};
