import React from 'react'
import FoodTable from './FoodTable'
import '../components/foodlist.css'
import { useSelector, useDispatch } from "react-redux";
import fetchAllFood from '../store/actions/fetchFood'
import {useEffect} from 'react'



function FoodList() {
const dispatch = useDispatch();
const result = useSelector((state) =>{
    return state.foods
});

useEffect(() => {
    dispatch(fetchAllFood()); 
  }, [dispatch]);

const foods = result.foods
  return (
    <div>
                <div className="details">
        <div className="menuList">
            <div className="cardHeader">
                <h2>Menu List</h2>
            </div>

            <table>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Description</td>
                        <td>Price</td>
                        <td>Category</td>
                        <td>Pict Food</td>
                        <td>Action</td>
                    </tr>
                </thead>

                <tbody>
                   {foods.map((food)=>{
                    return <FoodTable food={food} key={food.id}/>
                   })}
                </tbody>
            </table>
        </div>
    </div>
    </div>
  )
}

export default FoodList