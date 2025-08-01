import React from 'react'
import '../components/AddCategory.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import {useDispatch} from 'react-redux'
import {PostAddCategory} from '../store/actions/addCategory'

function AddCategory() {
    const [AddFormCategory, setaddCategory] = useState({
        name: ""
    });
    const dispatch = useDispatch()
    const navigate = useNavigate();
    function PostaddCategory(e) {
        e.preventDefault();
        dispatch(PostAddCategory(AddFormCategory))
          .then((response) => {
            if (!response.ok) {
              throw { message: response.statusText };
            }
            response.json();
          })
          .then((data) => {
            Swal.fire({
              title: "Success",
              text: "Adding New Category",
              icon: "success",
            });
            navigate("/CategoryList");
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
                <h2>Add New Category</h2>
            </div>

            <form className="reg-form" onSubmit={PostaddCategory}>
                <div className="field-row">
                    <label className="form-label" style={{marginTop: "20px"}}>Name</label>
                    <input style={{marginTop: "20px"}} type="text" id="username" className="field" value={AddFormCategory.name} onChange={(e) => {
                      setaddCategory({ ...AddFormCategory, name: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label"></label>
                    <button className="form-button">Create New Category</button>
                </div>
            </form>

        </div>
    </div>

    </div>
  )
}

export default AddCategory