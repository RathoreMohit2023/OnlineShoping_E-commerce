import axios from 'axios';
import { CREATE_REVIEW_REQUEST, CREATE_REVIEW_SUCCESS, CREATE_REVIEW_FAILURE } from '../actiontypes/CreateReviewActionTypes';
import { BASE_URL, Review_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64';

export const CreateReviewRequest = () => ({
  type: CREATE_REVIEW_REQUEST,
});

export const CreateReviewSuccess = (data) => ({
  type: CREATE_REVIEW_SUCCESS,
  payload: data,
});

export const CreateReviewFailure = (error) => ({
  type: CREATE_REVIEW_FAILURE,
  payload: error,
});

export const Create_Review_Action = (postData) => {
  return async (dispatch) => {
    dispatch(CreateReviewRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);
      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      const url = `${BASE_URL}${Review_Url}`;

      const response = await axios.post(url, postData, { headers });
    //   console.log(response.data, 'Review submit response');

      dispatch(CreateReviewSuccess(response.data));
    } catch (error) {
      console.error('Error fetching Review:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(CreateReviewFailure(errorMessage));
    }
  };
};
