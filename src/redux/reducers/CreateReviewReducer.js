// reducer.js
import { CREATE_REVIEW_REQUEST, CREATE_REVIEW_SUCCESS, CREATE_REVIEW_FAILURE } from '../actiontypes/CreateReviewActionTypes';

const initialState = {
  loading: false,
  CreateReview: [],
  error: null,
};
const CreateReviewReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_REVIEW_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case CREATE_REVIEW_SUCCESS:
      return {
        ...state,
        loading: false,
        CreateReview: action.payload,
      };
    case CREATE_REVIEW_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default CreateReviewReducer;
