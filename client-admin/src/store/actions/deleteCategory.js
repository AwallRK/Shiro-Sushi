import Swal from "sweetalert2";
import baseUrl from "../helpers/baseUrl";
import { CATEGORYFETCH } from "./actionsType";


export default function categoryDelete(id) {
    return (dispatch, getState) => {
      fetch(baseUrl+`categories/${id}`, {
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
          const updated = getState().categories.categories.filter((el) => el.id !== id);
          dispatch({ type: CATEGORYFETCH, payload: updated });
          Swal.fire({
            title: "Success",
            text: "Category has been deleted",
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