import React from "react";
import "../components/addFood.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Swal from "sweetalert2";
import { PostAddFood } from "../store/actions/addFood";
import { useSelector, useDispatch } from "react-redux";
import fetchAllCategories from "../store/actions/fetchCategories";

function AddFood() {
  const dispatch = useDispatch();
  const result = useSelector((state) => {
    return state.categories;
  });
  useEffect(() => {
    dispatch(fetchAllCategories());
  }, [dispatch]);
  const categories = result.categories;

  const [addFood, setaddFood] = useState({
    name: "",
    description: "",
    price: 0,
    imgUrl: "",
    categoryId: 0,
    ingredient: "",
  });

  const navigate = useNavigate();
  function PostaddFood(e) {
    e.preventDefault();
    console.log(addFood);
    dispatch(PostAddFood(addFood))
      .then((response) => {
        if (!response.ok) {
          throw { message: response.statusText };
        }
        response.json();
      })
      .then((data) => {
        Swal.fire({
          title: "Success",
          text: "Adding New Food",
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
            <h2>Add New Food</h2>
          </div>

          <form className="reg-form" onSubmit={PostaddFood}>
            <div className="field-row">
              <label className="form-label">Name Food</label>
              <input
                type="text"
                id="name"
                className="field"
                value={addFood.name}
                onChange={(e) => {
                  setaddFood({ ...addFood, name: e.target.value });
                }}
              />
            </div>
            <div className="field-row">
              <label className="form-label cf">Description</label>
              <input
                type="text"
                id="description"
                className="field"
                value={addFood.description}
                onChange={(e) => {
                  setaddFood({ ...addFood, description: e.target.value });
                }}
              />
            </div>
            <div className="field-row">
              <label className="form-label">Price</label>
              <input
                type="number"
                id="price"
                className="field"
                value={addFood.price}
                onChange={(e) => {
                  setaddFood({ ...addFood, price: e.target.value });
                }}
              />
            </div>
            <div className="field-row">
              <label className="form-label">ImageUrl</label>
              <input
                type="text"
                id="imgUrl"
                className="field"
                value={addFood.imgUrl}
                onChange={(e) => {
                  setaddFood({ ...addFood, imgUrl: e.target.value });
                }}
              />
            </div>
            <div className="field-row">
              <label className="form-label">Category</label>
              <select
                className="border-2"
                value={addFood.categoryId}
                onChange={(e) => {
                  setaddFood({ ...addFood, categoryId: e.target.value });
                }}
              >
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
              <label className="form-label">Ingredients</label>
              <input
                type="text"
                id="ingredient"
                className="field"
                value={addFood.ingredient}
                onChange={(e) => {
                  setaddFood({ ...addFood, ingredient: e.target.value });
                }}
              />
            </div>
            <div className="field-row">
              <label className="form-label"></label>
              <button className="form-button">Create New Food</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddFood;
