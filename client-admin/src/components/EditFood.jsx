import React from 'react'
import '../components/EditFood.css'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Swal from 'sweetalert2';
import { PostEditFood } from '../store/actions/addFood';
import { useParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import fetchAllCategories from "../store/actions/fetchCategories";
import fetchFoodDetail from '../store/actions/fetchDetailFood';


function EditFood() {
  const {id} = useParams();
  const dispatch = useDispatch();
  const result = useSelector((state) => {
    return state.categories;
  });
  
  const foodDetail = useSelector((state) =>{
    return state.foods.food
  })
  const [editFood, seteditFood] = useState({
    name: "",
    description: "",
    price: 0,
    imgUrl: "",
    categoryId: 0,
    ingredient: "",
  });
  useEffect(() => {
    dispatch(fetchAllCategories());
    dispatch(fetchFoodDetail(id))
  }, [id]);
  useEffect(() =>{
    if(foodDetail){
      seteditFood({
        name: foodDetail.name,
        description: foodDetail.description,
        price: foodDetail.price,
        imgUrl: foodDetail.imgUrl,
        categoryId: foodDetail.categoryId,
        ingredient: foodDetail?.Ingredient?.name,
      })
    }
  }, [foodDetail])
  const categories = result.categories;
    const navigate = useNavigate();
   
      function PosteditFood(e) {
        e.preventDefault();
        dispatch(PostEditFood(editFood, foodDetail.id))
          .then((response) => {
            if (!response.ok) {
              throw { message: response.statusText };
            }
            response.json();
          })
          .then((data) => {
            Swal.fire({
              title: "Success",
              text: "Edit Food",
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
                <h2>Edit Food</h2>
            </div>

            <form className="reg-form" onSubmit={PosteditFood}>
                <div className="field-row">
                    <label className="form-label" >Name Food</label>
                    <input type="text" id="name" className="field" value={editFood.name}  onChange={(e) => {
                      seteditFood({ ...editFood, name: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label cf" >Description</label>
                    <input type="text" id="description" className="field" value={editFood.description}  onChange={(e) => {
                      seteditFood({ ...editFood, description: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >Price</label>
                    <input type="number" id="price" className="field" value={editFood.price}  onChange={(e) => {
                      seteditFood({ ...editFood, price: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label" >ImageUrl</label>
                    <input type="text" id="imgUrl" className="field" value={editFood.imgUrl}  onChange={(e) => {
                      seteditFood({ ...editFood, imgUrl: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label">Category</label>
                    <select className="border-2" value={editFood.categoryId}  onChange={(e) => {
                      seteditFood({ ...editFood, categoryId: e.target.value });
                    }}>
                    {categories.map((e) => {
                      return (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      );
                    })}
                    </select>
                </div>
                <div className="field-row">
                    <label className="form-label" >Ingredients</label>
                    <input type="text" id="ingredient" className="field" value={editFood.ingredient}  onChange={(e) => {
                      seteditFood({ ...editFood, ingredient: e.target.value });
                    }}/>
                </div>
                <div className="field-row">
                    <label className="form-label"></label>
                    <button className="form-button">Edit Food</button>
                </div>
            </form>

        </div>
    </div>

    </div>
  )
}

export default EditFood