// reducer.js
import { Review_REQUEST, Review_SUCCESS, Review_FAILURE } from '../actiontypes/ReviewActionTypes';

const initialState = {
  loading: false,
  Reviews: [],
  error: null,
};
const ReviewReducer = (state = initialState, action) => {
  switch (action.type) {
    case Review_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case Review_SUCCESS:
      return {
        ...state,
        loading: false,
        Reviews: action.payload,
      };
    case Review_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default ReviewReducer;
