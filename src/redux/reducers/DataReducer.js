import { DATA_DETAILES } from "../actiontypes/DataTypes";
const initialState = {
  dataDetaile: []
};
export default function appDataReducer(state = initialState, action) {
  switch (action.type) {
    case DATA_DETAILES:
      return {
        ...state,
        dataDetaile: action.data,
      };

    default: {
      return state;
    }
  }
}