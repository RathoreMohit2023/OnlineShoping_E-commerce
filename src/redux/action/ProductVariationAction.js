import axios from 'axios';
import { GET_PRODUCTVARIATION_REQUEST, GET_PRODUCTVARIATION_SUCCESS, GET_PRODUCTVARIATION_FAILURE } from '../actiontypes/ProductVariationActionTypes';
import { BASE_URL, Get_ProductVariation_Url1, Get_ProductVariation_Url2, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; 

export const GetProductVariationRequest = () => ({
  type: GET_PRODUCTVARIATION_REQUEST,
});

export const GetProductVariationSuccess = (data) => ({
  type: GET_PRODUCTVARIATION_SUCCESS,
  payload: data,
});

export const GetProductVariationFailure = (error) => ({
  type: GET_PRODUCTVARIATION_FAILURE,
  payload: error,
});

export const Get_ProductVariation_Action = (postData) => {
  return async (dispatch) => {
    dispatch(GetProductVariationRequest());

    try {

      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials); 

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };
      const response = await axios.get(BASE_URL + Get_ProductVariation_Url1 + postData + Get_ProductVariation_Url2, { headers });
      // console.log(response.data, 'Response variation');

      dispatch(GetProductVariationSuccess(response.data));
    } catch (error) {
      console.error('Error fetching ProductVariation:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetProductVariationFailure(errorMessage));
    }
  };
};
