import React from 'react'
import '../components/AddAdmin.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import {PostRegister} from '../store/actions/loginAction'
import {useDispatch} from 'react-redux'

function AddAdmin() {
    const [addAdmin, setaddAdmin] = useState({
        username: "", 
        email: "",
        password: "", 
        phoneNumber: "", 
        address: ""
    });
    const navigate = useNavigate();
    const dispatch = useDispatch()
    function PostaddAdmin(e) {
        e.preventDefault();
        dispatch(PostRegister(addAdmin))
          .then((response) => {
            if (!response.ok) {
              throw { message: response.statusText };
            }
            response.json();
          })
          .then((data) => {
            Swal.fire({
              title: "Success",
              text: "Adding New Admin",
              icon: "success",
            });
            navigate("/");
          })
          .catch((err) =>
            Swal.fire({
              title: "ERROR",
              text: err.message,
              icon: "error",
            })
          );
      }
  return (
    <div>
            <div className="details">
        <div className="board">
            <div className="cardHeader">
                <h2>Add New Admin</h2>
            </div>

            <form className="reg-form" onSubmit={PostaddAdmin}>
                <div className="field-row">
                    <label className="form-label" >Username</label>
                    <input type="text" id="username" className="field" value={addAdmin.username} onChange={(e) => {
                      setaddAdmin({ ...addAdmin, username: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >Email</label>
                    <input type="text" id="email" className="field" value={addAdmin.email} onChange={(e) => {
                      setaddAdmin({ ...addAdmin, email: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >Password</label>
                    <input type="password" style={{borderColor: "black", borderStyle:"solid", color: "black", borderWidth: "1px", width: "240px"}} value={addAdmin.password} onChange={(e) => {
                      setaddAdmin({ ...addAdmin, password: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >Phone Number</label>
                    <input  type="text" id="phoneNumber" className="field" value={addAdmin.phoneNumber} onChange={(e) => {
                      setaddAdmin({ ...addAdmin, phoneNumber: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >Address</label>
                    <input type="text" id="address" className="field" value={addAdmin.address} onChange={(e) => {
                      setaddAdmin({ ...addAdmin, address: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label"></label>
                    <button className="form-button">Create New Admin</button>
                </div>
            </form>

        </div>
    </div>

    </div>
  )
}

export default AddAdmin