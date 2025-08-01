import baseUrl from "../helpers/baseUrl";
import { CATEGORY_DETAIL } from "./actionsType";



function getCategoryDetail(payload) {
  return {
    type: CATEGORY_DETAIL,
    payload,
  };
}

export default function fetchCategoryDetail(id) {
  return (dispatch) => {
    fetch(baseUrl+`categories/${id}`, {
      method: "get",
      headers: {
        access_token: localStorage.getItem("access_token"),
      },
    })
      .then((response) => {
        if(!response.ok){
          throw {message: response.statusText }
        }
        return response.json();
      })
      .then((data) => {
        dispatch(getCategoryDetail(data));
      })
      .catch((err) => {
        console.log(err)
      });
  };
}