// reducer.js
import {
  GET_COUPAN_REQUEST,
  GET_COUPAN_SUCCESS,
  GET_COUPAN_FAILURE,
} from '../actiontypes/GetCoupanActionTypes';

const initialState = {
  loading: false,
  Coupan: null,
  error: null,
};
const GetCoupanReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_COUPAN_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_COUPAN_SUCCESS:
      return {
        ...state,
        loading: false,
        Coupan: action.payload,
      };
    case GET_COUPAN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default GetCoupanReducer;
