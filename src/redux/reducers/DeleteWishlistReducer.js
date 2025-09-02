// reducer.js
import { DELETE_WISHLIST_REQUEST, DELETE_WISHLIST_SUCCESS, DELETE_WISHLIST_FAILURE } from '../actiontypes/DeletewishlistActionTypes';

const initialState = {
  loading: false,
  DeleteWishlist: [],
  error: null,
};
const DeleteWishlistReducer = (state = initialState, action) => {
  switch (action.type) {
    case DELETE_WISHLIST_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case DELETE_WISHLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        DeleteWishlist: action.payload,
      };
    case DELETE_WISHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default DeleteWishlistReducer;
