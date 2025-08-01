import { FOODFETCH } from "./actionsType";
import baseUrl from "../helpers/baseUrl";

function getAllFood(payload) {
  return {
    type: FOODFETCH,
    payload,
  };
}

export default function fetchAllFood() {
  return (dispatch) => {
    fetch(baseUrl + "food", {
      method: "Get",
    })
      .then((res) => {
        if(!res.ok){
          throw {message: res.statusText }
        }
        return res.json();
      })
      .then((data) => {
        dispatch(getAllFood(data));
      })
      .catch((err) => {
        console.log(err);
      });
  };
}
