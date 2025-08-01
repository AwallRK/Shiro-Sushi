import Swal from "sweetalert2";
import baseUrl from "../helpers/baseUrl";
import { FOODFETCH } from "./actionsType";


export default function foodDelete(id) {
    return (dispatch, getState) => {
      fetch(baseUrl+`food/${id}`, {
        method: "DELETE",
        headers: {
          access_token: localStorage.getItem("access_token"),
        },
      })
        .then((res) => {
          if (!res.ok) {
            throw { message: res.statusText };
          }
          return res.json();
        })
        .then((data) => {
          const updated = getState().foods.foods.filter((el) => el.id !== id);
          dispatch({ type: FOODFETCH, payload: updated });
          Swal.fire({
            title: "Success",
            text: "Foods has been deleted",
            icon: "success",
          });
        })
        .catch((err) =>
          Swal.fire({
            title: "ERROR",
            text: err.message,
            icon: "error",
          })
        );
    };
  }