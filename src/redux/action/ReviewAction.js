import axios from 'axios';
import { Review_REQUEST, Review_SUCCESS, Review_FAILURE } from '../actiontypes/ReviewActionTypes';
import { BASE_URL, Review_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64';

export const ReviewRequest = () => ({
  type: Review_REQUEST,
});

export const ReviewSuccess = (data) => ({
  type: Review_SUCCESS,
  payload: data,
});

export const ReviewFailure = (error) => ({
  type: Review_FAILURE,
  payload: error,
});

export const Review_Action = (id) => {
  return async (dispatch) => {
    dispatch(ReviewRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      // Construct the URL with the ID
      const url = `${BASE_URL}${Review_Url}?product=${id}`;

      const response = await axios.get(url, { headers });
    //   console.log(response.data, 'Review Response');

      dispatch(ReviewSuccess(response.data));
    } catch (error) {
      console.error('Error fetching Review:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(ReviewFailure(errorMessage));
    }
  };
};
