import axios from 'axios';
import { GET_CATEGORY_REQUEST, GET_CATEGORY_SUCCESS, GET_CATEGORY_FAILURE } from '../actiontypes/GetCategoryActionTypes';
import { BASE_URL, Get_Category_url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64

// Action creator for initiating API request
export const GetCategoryRequest = () => ({
  type: GET_CATEGORY_REQUEST,
});

// Action creator for successful API response
export const GetCategorySuccess = (data) => ({
  type: GET_CATEGORY_SUCCESS,
  payload: data,
});

// Action creator for API request failure
export const GetCategoryFailure = (error) => ({
  type: GET_CATEGORY_FAILURE,
  payload: error,
});

// Async action creator using Redux Thunk
export const Get_Category_Action = () => {
  return async (dispatch) => {
    dispatch(GetCategoryRequest());

    try {

      // Encode credentials for Basic Authentication
      const credentials = `${Username}:${Password}`;
      // console.log(credentials, ' Credentials');
      const encodedCredentials = Base64.encode(credentials); // Use js-base64 to encode
      // console.log(encodedCredentials, 'Encoded Credentials');

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      // Fetch data with Basic Authentication using axios
      const response = await axios.get(BASE_URL + Get_Category_url, { headers });
    //   console.log(response.data, 'Response');

      dispatch(GetCategorySuccess(response.data));
    } catch (error) {
      // Check for Axios errors
      console.error('Error fetching CATEGORY:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetCategoryFailure(errorMessage));
    }
  };
};
