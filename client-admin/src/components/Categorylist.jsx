import React from 'react'
import CategoryTable from './CategoryTable'
import '../components/Categorylist.css'
import { useSelector, useDispatch } from "react-redux";
import fetchAllCategories from '../store/actions/fetchCategories'
import {useEffect} from 'react'
import {Link} from 'react-router-dom'


function CategoryList() {
const dispatch = useDispatch();
const result = useSelector((state) =>{
    return state.categories
});
useEffect(() => {
    dispatch(fetchAllCategories()); 
  }, [dispatch]);

const categories = result.categories
  return (
    <div>
                <div className="details">
        <div className="menuList">
            <div className="cardHeader">
                <h2>Category List</h2>
                <Link to={'/AddCategory'}><span className="status Edit">Create</span></Link>
            </div>

            <table>
                <thead>
                    <tr>
                        <td>No</td>
                        <td>Category Name</td>
                        <td>Action</td>

                    </tr>
                </thead>

                <tbody>
                {categories.map((category, index)=>{
                    return <CategoryTable category={category} index={index} key={category.id}/>
                   })}
                </tbody>
            </table>
        </div>
    </div>
    </div>
  )
}

export default CategoryList