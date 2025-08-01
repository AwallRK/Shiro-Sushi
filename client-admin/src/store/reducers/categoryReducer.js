import { CATEGORYFETCH, CATEGORY_DETAIL } from "../actions/actionsType";


const initState = {
    categories: [],
    category: {},
  };
  
  export const categoryReducer = (state = initState, action) => {
    switch (action.type) {
      case CATEGORYFETCH:
        return {
          ...state,
          categories: action.payload,
        };
  
      case CATEGORY_DETAIL:
        return {
          ...state,
          category: action.payload,
        };
  
      default:
        return state;
    }
  };