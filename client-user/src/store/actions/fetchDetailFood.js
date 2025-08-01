import baseUrl from "../helpers/baseUrl";
import { FOOD_DETAIL } from "./actionsType";



function getFoodDetail(payload) {
  return {
    type: FOOD_DETAIL,
    payload,
  };
}

export default function fetchFoodDetail(id) {
  return (dispatch) => {
    fetch(baseUrl+`food/${id}`, {
      method: "get",

    })
      .then((response) => {
        if(!response.ok){
          throw {message: response.statusText }
        }
        return response.json();
      })
      .then((data) => {
        console.log(data)
        dispatch(getFoodDetail(data));
      })
      .catch((err) => {
        console.log(err)
      });
  };
}