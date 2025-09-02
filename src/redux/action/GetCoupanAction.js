import axios from 'axios';
import { GET_COUPAN_REQUEST, GET_COUPAN_SUCCESS, GET_COUPAN_FAILURE } from '../actiontypes/GetCoupanActionTypes';
import { BASE_URL, Get_Coupan_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64

export const GetCoupanRequest = () => ({
  type: GET_COUPAN_REQUEST,
});

export const GetCoupanSuccess = (data) => ({
  type: GET_COUPAN_SUCCESS,
  payload: data,
});

export const GetCoupanFailure = (error) => ({
  type: GET_COUPAN_FAILURE,
  payload: error,
});

export const Get_Coupan_Action = () => {
  return async (dispatch) => {
    dispatch(GetCoupanRequest());

    try {

      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      const response = await axios.get(BASE_URL + Get_Coupan_Url, { headers });
    //   console.log(response.data, 'Response coupan');

      dispatch(GetCoupanSuccess(response.data));
    } catch (error) {
      console.error('Error fetching COUPAN:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetCoupanFailure(errorMessage));
    }
  };
};
