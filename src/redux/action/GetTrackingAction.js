import axios from 'axios';
import { GET_TRACKING_REQUEST, GET_TRACKING_SUCCESS, GET_TRACKING_FAILURE } from '../actiontypes/GetTrackingActionTypes';
import { BASE_URL, Get_Tracking_Url, Username, Password } from '../NWConfig';
import { Base64 } from 'js-base64'; // Import Base64 from js-base64

export const GetTrackingRequest = () => ({
  type: GET_TRACKING_REQUEST,
});

export const GetTrackingSuccess = (data) => ({
  type: GET_TRACKING_SUCCESS,
  payload: data,
});

export const GetTrackingFailure = (error) => ({
  type: GET_TRACKING_FAILURE,
  payload: error,
});

export const Get_Tracking_Action = (id) => {
  return async (dispatch) => {
    dispatch(GetTrackingRequest());
    try {
      const credentials = `${Username}:${Password}`;
      const encodedCredentials = Base64.encode(credentials);

      const headers = {
        'Authorization': `Basic ${encodedCredentials}`
      };

      const url = `${BASE_URL}${Get_Tracking_Url}?customer=${id}`;

      const response = await axios.get(url, { headers });
      // console.log(response.data, 'Tracking Responseeeeeeeeeee');

      dispatch(GetTrackingSuccess(response.data));
    } catch (error) {
      console.error('Error fetching Tracking:', error.response ? error.response.data : error.message);

      const errorMessage = error.response
        ? error.response.data.message || error.message
        : error.message;

      dispatch(GetTrackingFailure(errorMessage));
    }
  };
};
