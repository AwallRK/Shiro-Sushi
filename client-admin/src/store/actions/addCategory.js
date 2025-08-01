import baseUrl from "../helpers/baseUrl";

export function PostAddCategory(form) {
    return (dispatch) => {
     return  fetch(baseUrl + `categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          access_token: localStorage.access_token,
        },
        body: JSON.stringify(form),
      })
          
    };
  }
  export function PostEditCategory(form, id) {
    return (dispatch) => {
     return  fetch(baseUrl + `categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          access_token: localStorage.access_token,
        },
        body: JSON.stringify(form),
      })
          
    };
  }