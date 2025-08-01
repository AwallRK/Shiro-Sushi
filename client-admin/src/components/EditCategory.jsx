import React from 'react'
import '../components/EditCategory.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Swal from 'sweetalert2';
import baseUrl from '../store/helpers/baseUrl';
import { useParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import fetchCategoryDetail from '../store/actions/fetchDetailCategory';
import {PostEditCategory} from '../store/actions/addCategory'


function EditCategory() {
  const {id} = useParams();
  const dispatch = useDispatch();
  
  const categoryDetail = useSelector((state) =>{
    return state.categories.category
  })
  const [editCategory, seteditCategory] = useState({
    name: "",

  });
  useEffect(() => {
    dispatch(fetchCategoryDetail(id))
  }, []);
  
  useEffect(() =>{
    if(categoryDetail){
      seteditCategory({
        name: categoryDetail.name,
      })
    }
  }, [categoryDetail])
    const navigate = useNavigate();
   
      function PosteditCategory(e) {
        e.preventDefault();
        dispatch(PostEditCategory(editCategory, categoryDetail.id))
          .then((response) => {
            if (!response.ok) {
              throw { message: response.statusText };
            }
            response.json();
          })
          .then((data) => {
            Swal.fire({
              title: "Success",
              text: "Edit Category",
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
                <h2>Edit Food</h2>
            </div>

            <form className="reg-form" onSubmit={PosteditCategory}>
                <div className="field-row">
                    <label className="form-label" style={{marginTop: "20px"}} >Name Food</label>
                    <input style={{marginTop: "20px"}}  type="text" id="name" className="field" value={editCategory.name}  onChange={(e) => {
                      seteditCategory({ ...editCategory, name: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label"></label>
                    <button className="form-button">Edit Category</button>
                </div>
            </form>

        </div>
    </div>

    </div>
  )
}

export default EditCategory