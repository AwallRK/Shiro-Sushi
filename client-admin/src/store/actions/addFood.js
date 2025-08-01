import baseUrl from "../helpers/baseUrl";

export function PostAddFood(form) {
    return (dispatch) => {
     return  fetch(baseUrl + `food`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          access_token: localStorage.access_token,
        },
        body: JSON.stringify(form),
      })
          
    };
  }

  export function PostEditFood(form, id) {
    return (dispatch) => {
     return  fetch(baseUrl + `food/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          access_token: localStorage.access_token,
        },
        body: JSON.stringify(form),
      })
          
    };
  }