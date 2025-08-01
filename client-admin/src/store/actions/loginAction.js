import baseUrl from "../helpers/baseUrl";

export function PostLogin(form) {
    return (dispatch) => {
     return fetch(baseUrl+"login",{
            method: "Post",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form)
           })
          
    };
  }

  export function PostRegister(form) {
    return (dispatch) => {
        return fetch(baseUrl + `register`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              access_token: localStorage.getItem("access_token"),
            },
            body: JSON.stringify(form),
          })
    }
  }
