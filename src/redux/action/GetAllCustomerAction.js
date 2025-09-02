import axios from 'axios';
import { GET_ALL_CUSTOMER_REQUEST, GET_ALL_CUSTOMER_SUCCESS, GET_ALL_CUSTOMER_FAILURE } from '../actiontypes/GetAllCustomerActionTypes';
import { BASE_URL, All_Customer_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const GetAllCustomerRequest = () => ({
  type: GET_ALL_CUSTOMER_REQUEST,
});

export const GetAllCustomerSuccess = (data) => ({
  type: GET_ALL_CUSTOMER_SUCCESS,
  payload: data,
});

export const GetAllCustomerFailure = (error) => ({
  type: GET_ALL_CUSTOMER_FAILURE,
  payload: error,
});

export const Get_All_Customer_Action = (email) => {
  return async (dispatch) => {
    dispatch(GetAllCustomerRequest());

    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); // Use js-base64 to encode

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`,
      };

      let requestUrl = BASE_URL + All_Customer_Url;
      if (email) {
        requestUrl += `?email=${encodeURIComponent(email)}`; // Add email as a query param
      }

      const response = await axios.get(requestUrl, { headers });
    //  console.log(response.data, 'forget pass')
      dispatch(GetAllCustomerSuccess(response.data));;
      if (response.data) {
        return(response.data)
      }
    } catch (error) {
      console.error('Error Getting all customer:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetAllCustomerFailure(errorMessage));
    }
  };
};
