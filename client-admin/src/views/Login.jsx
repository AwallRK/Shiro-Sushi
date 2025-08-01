import React from 'react'
import koki from '../assets/koki.png'
import '../views/login.css'
import { Link, useNavigate } from "react-router-dom";
import {useState} from "react"
import {PostLogin} from '../store/actions/loginAction';
import {useDispatch} from 'react-redux'
import Swal from "sweetalert2";

function Login() {
  const [inputFormLogin, setInputFormLogin] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch()
  const handleSubmitLogin = (e) => {
    e.preventDefault();
    dispatch(PostLogin(inputFormLogin))
    .then((response) =>{
      if(!response.ok){
        throw {message: response.statusText}
      }
      return response.json()
     })
     .then((data)=>{
      localStorage.setItem("access_token", data.access_token);
      navigate('/');
      Swal.fire({
        title: "Login Success",
        text: "Welcome",
        icon: "success",
      });
     })
     .catch((err) => {
      Swal.fire({
        title: "ERROR",
        text: err.message,
        icon: "error",
      })
    })
  };
  return (
    <section id="login-page">
    <div className="loginbox">
        <img src={koki} alt="" className="avatar" />
        <h1 className="title">Login</h1>
        <form onSubmit={handleSubmitLogin}>
            <p>Email</p>
            <input type="text" name="email" placeholder="Enter Email here" value={inputFormLogin.email} onChange={(e)=>{
              setInputFormLogin({
                ...inputFormLogin,
                email: e.target.value
              })
            }}/>
            <p>Password</p>
            <input type="password" name="password" placeholder="Enter Password here" value={inputFormLogin.password} onChange={(e)=>{
              setInputFormLogin({
                ...inputFormLogin,
                password: e.target.value
              })
            }}/>
            <input type="submit" name="" value="Login" />

            <Link to="/register" > Doesn't have an account?</Link>
        </form>
    </div>
</section>
  )
}

export default Login