// reducer.js
import { GET_PRODUCTVARIATION_REQUEST, GET_PRODUCTVARIATION_SUCCESS, GET_PRODUCTVARIATION_FAILURE } from '../actiontypes/ProductVariationActionTypes';

const initialState = {
  loading: false,
  ProductVariation: [],
  error: null,
};
const ProductVariationReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_PRODUCTVARIATION_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_PRODUCTVARIATION_SUCCESS:
      return {
        ...state,
        loading: false,
        ProductVariation: action.payload,
      };
    case GET_PRODUCTVARIATION_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default ProductVariationReducer;
