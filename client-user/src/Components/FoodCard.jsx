import React from 'react'
import {Link} from 'react-router-dom'
function FoodCard({food}) {
  return (
    <a className="group" href='/'>
        <div className="w-full aspect-w-1 aspect-h-1 overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
            <img src={food.imgUrl} alt="" className="w-96 h-48 object-center object-cover group-hover:opacity-75 ml-2 mt-2" />
        </div>
        <div className="grid ml-2 bg-gray-50 border">
            <p className="mt-0 ml-2 text-lg font-medium text-gray-900 ">
               {food.name}
            </p>
            <h3 className="mt-0 ml-2 text-sm text-gray-700 w-52 h-20 text-justify">
               {food.description}
            </h3>
            <p className="mt-2 ml-2 text-lg font-medium text-gray-900">
                Rp. {food.price.toLocaleString()},00
            </p>
            <div className="flex justify-end">
                <Link to={`/Details/${food.id}`}>
                <button className="text-end bg-amber-500 hover:bg-amber-700 px-2 py-1 m-2 rounded">Details</button>
                </Link>
                
            </div>
        </div>

    </a>
  )
}

export default FoodCard