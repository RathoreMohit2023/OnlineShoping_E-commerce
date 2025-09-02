// reducer.js
import { CREATE_GOOGLE_USER_REQUEST, CREATE_GOOGLE_USER_SUCCESS, CREATE_GOOGLE_USER_FAILURE } from '../actiontypes/GoogleUserCreateActionTypes';

const initialState = {
  loadingGoogle: false,
  GoogleUserCreate: [],
  error: null,
};
const GoogleUserCreateReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_GOOGLE_USER_REQUEST:
      return {
        ...state,
        loadingGoogle: true,
      };
    case CREATE_GOOGLE_USER_SUCCESS:
      return {
        ...state,
        loadingGoogle: false,
        GoogleUserCreate: action.payload,
      };
    case CREATE_GOOGLE_USER_FAILURE:
      return {
        ...state,
        loadingGoogle: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default GoogleUserCreateReducer;
