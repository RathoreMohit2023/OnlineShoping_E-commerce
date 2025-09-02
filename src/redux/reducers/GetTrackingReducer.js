// reducer.js
import { GET_TRACKING_REQUEST, GET_TRACKING_SUCCESS, GET_TRACKING_FAILURE } from '../actiontypes/GetTrackingActionTypes';

const initialState = {
  loading: false,
  TrackingData: [],
  error: null,
};
const GetTrackingReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_TRACKING_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_TRACKING_SUCCESS:
      return {
        ...state,
        loading: false,
        TrackingData: action.payload,
      };
    case GET_TRACKING_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default GetTrackingReducer;
