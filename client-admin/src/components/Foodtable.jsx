import React from 'react'
import foodDelete from '../store/actions/deleteFood';
import {useDispatch} from 'react-redux'
import {Link} from 'react-router-dom'

function FoodTable({food}) {
  const dispatch = useDispatch();
  const deleteFood = (id) => {
    dispatch(foodDelete(id));
  };
  return (
    <tr>
    <td>{food.name}</td>
    <td>{food.description}</td>
    <td>Rp. {food.price.toLocaleString()}.00</td>
    <td>{food.Category.name}</td>
    <td>
        <img src={food.imgUrl} alt='' className="img-food" />
    </td>
    <td>
        <Link to={`/Food/${food.id}`}><span className="status Edit">Edit</span></Link>
        <a href="/" onClick={(e) => {
          e.preventDefault()
          deleteFood(food.id)}}><span className="status Delete">Delete</span></a>
    </td>
</tr>
  )
}

export default FoodTable