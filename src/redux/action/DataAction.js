import { DATA_DETAILES } from "../actiontypes/DataTypes";

export const get_detailes_action = (data) => dispatch => {
  dispatch({ type: DATA_DETAILES, data: data });
}

