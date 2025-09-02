import axios from 'axios';
import { CREATE_SHIPPMENT_REQUEST, CREATE_SHIPPMENT_SUCCESS, CREATE_SHIPPMENT_FAILURE } from '../actiontypes/CreateShippmentActionTypes';
import { BASE_URL, Create_Shippment_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const CreateShippmentRequest = () => ({
  type: CREATE_SHIPPMENT_REQUEST,
});

export const CreateShippmentSuccess = (data) => ({
  type: CREATE_SHIPPMENT_SUCCESS,
  payload: data,
});

export const CreateShippmentFailure = (error) => ({
  type: CREATE_SHIPPMENT_FAILURE,
  payload: error,
});

export const Create_SHIPPMENT_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CreateShippmentRequest());
  //  console.log(postData, 'posting SHIPPMENT')
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
        'Content-Type': 'application/json'
      };

      const response = await axios.post(BASE_URL + Create_Shippment_Url, postData,{ headers });
      // console.log(response.data, 'Response SHIPPMENT');

      dispatch(CreateShippmentSuccess(response.data));
    } catch (error) {
      console.error('Error fetching CATEGORY:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CreateShippmentFailure(errorMessage));
    }
  };
};
