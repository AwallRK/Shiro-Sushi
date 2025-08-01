import React from "react";
import categoryDelete from "../store/actions/deleteCategory";
import { useDispatch } from "react-redux";
import {Link} from 'react-router-dom'

function CategoryTable({ category, index }) {
  const dispatch = useDispatch();
  const deleteCategory = (id) => {
    dispatch(categoryDelete(id));
  };
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{category.name}</td>

      <td>
        <Link to={`/Category/${category.id}`}>
          <span className="status Edit">Edit</span>
        </Link>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            deleteCategory(category.id);
          }}
        >
          <span className="status Delete">Delete</span>
        </a>
      </td>
    </tr>
  );
}

export default CategoryTable;
