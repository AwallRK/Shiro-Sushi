import { INGREDIENTSFETCH } from "../actions/actionsType";

const initState = {
    ingredients: [],

  };
  
  export const ingredientReducer = (state = initState, action) => {
    switch (action.type) {
      case INGREDIENTSFETCH:
        return {
          ...state,
          ingredients: action.payload,
        };
  
  
      default:
        return state;
    }
  };