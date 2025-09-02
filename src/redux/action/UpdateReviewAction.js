import axios from 'axios';
import { UPDATE_REVIEW_REQUEST, UPDATE_REVIEW_SUCCESS, UPDATE_REVIEW_FAILURE } from '../actiontypes/UpdateReviewActionTypes';
import { BASE_URL, Review_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64';

export const UpdateReviewRequest = () => ({
  type: UPDATE_REVIEW_REQUEST,
});

export const UpdateReviewSuccess = (data) => ({
  type: UPDATE_REVIEW_SUCCESS,
  payload: data,
});

export const UpdateReviewFailure = (error) => ({
  type: UPDATE_REVIEW_FAILURE,
  payload: error,
});

export const Update_Review_Action = (reviewId, postData) => {
  return async (dispatch) => {
    dispatch(UpdateReviewRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      // Append review ID to the URL for updating a specific review
      const url = `${BASE_URL}${Review_Url}/${reviewId}`;

      const response = await axios.put(url, postData, { headers });
      // console.log(response.data, 'Review Update response');

      dispatch(UpdateReviewSuccess(response.data));
    } catch (error) {
      console.error('Error Updating Review:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(UpdateReviewFailure(errorMessage));
    }
  };
};
