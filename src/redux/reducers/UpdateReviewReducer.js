// reducer.js
import { UPDATE_REVIEW_REQUEST, UPDATE_REVIEW_SUCCESS, UPDATE_REVIEW_FAILURE } from '../actiontypes/UpdateReviewActionTypes';

const initialState = {
  loading: false,
  UpdateReview: [],
  error: null,
};
const UpdateReviewReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_REVIEW_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case UPDATE_REVIEW_SUCCESS:
      return {
        ...state,
        loading: false,
        UpdateReview: action.payload,
      };
    case UPDATE_REVIEW_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default UpdateReviewReducer;
