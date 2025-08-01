import { CATEGORYFETCH } from "./actionsType";
import baseUrl from "../helpers/baseUrl";

function getAllCategories(payload) {
  return {
    type: CATEGORYFETCH,
    payload,
  };
}

export default function fetchAllCategories() {
  return (dispatch) => {
    fetch(baseUrl + "categories", {
      method: "Get",
      headers: { access_token: localStorage.getItem("access_token") },
    })
      .then((res) => {
        if(res.ok === false){
          throw {message: res.statusText }
        }
        return res.json();
      })
      .then((data) => {
        dispatch(getAllCategories(data));
      })
      .catch((err)=>{
        console.log(err)
      })
  };
}
