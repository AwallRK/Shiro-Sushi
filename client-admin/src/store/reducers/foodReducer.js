import { FOODFETCH, FOOD_DETAIL } from "../actions/actionsType";

const initState = {
    foods: [],
    food: {},
  };
  
  export const foodReducer = (state = initState, action) => {
    switch (action.type) {
      case FOODFETCH:
        return {
          ...state,
          foods: action.payload,
        };
  
      case FOOD_DETAIL:
        return {
          ...state,
          food: action.payload,
        };
  
      default:
        return state;
    }
  };