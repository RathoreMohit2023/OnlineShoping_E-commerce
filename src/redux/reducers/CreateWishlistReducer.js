// reducer.js
import { CREATE_WISHLIST_REQUEST, CREATE_WISHLIST_SUCCESS, CREATE_WISHLIST_FAILURE } from '../actiontypes/CreateWishListActionTypes';

const initialState = {
  loading: false,
  Wishlist: [],
  error: null,
};
const WishlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_WISHLIST_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case CREATE_WISHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        Wishlist: action.payload,
      };
    case CREATE_WISHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default WishlistReducer;
