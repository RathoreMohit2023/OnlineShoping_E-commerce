// reducer.js
import { GET_WISHLIST_REQUEST, GET_WISHLIST_SUCCESS, GET_WISHLIST_FAILURE } from '../actiontypes/GetWishlistActionTypes';

const initialState = {
  loading: false,
  GetWishlist: [],
  error: null,
};
const GetWishlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_WISHLIST_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_WISHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        GetWishlist: action.payload,
      };
    case GET_WISHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default GetWishlistReducer;
