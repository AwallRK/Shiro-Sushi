import React from "react";
import Navbar from "../Components/Navbar";
import { useParams } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import fetchFoodDetail from "../store/actions/fetchDetailFood";
import { Convert } from "../store/helpers/convert";

function Ingredient({ element }) {
  return <p className="">{element}</p>;
}
function DetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const fooddetails = useSelector((state) => {
    return state.food;
  });
  const ingredient = fooddetails?.Ingredient?.name.split(",").map((el) => {
    return `- ${el}`;
  });
  useEffect(() => {
    dispatch(fetchFoodDetail(id));
  }, [id]);
  console.log(ingredient);
  return (
    <>
      <Navbar />
      <section className="bg-gray-100 w-full h-screen">
        <div className="relative max-w-screen-xl px-4 py-8 mx-auto">
          <div className="grid items-start grid-cols-1 gap-8 md:grid-cols-2 mt-2">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
              <div>
                <img
                  className="rounded-xl object-center object-cover w-full h-80 mt-5"
                  src={fooddetails.imgUrl}
                />
              </div>
            </div>

            <div className="sticky top-0">
              <div className="flex justify-between mt-14">
                <div className="max-w-[35ch]">
                  <h1 className="text-xl font-bold">{fooddetails?.name}</h1>

                  <p className="mt-1 text-sm">{fooddetails?.Category?.name}</p>
                </div>

                <p className="text-lg font-bold">
                  {Convert(fooddetails.price)},00
                </p>
              </div>

              <details className="relative mt-4 group">
                <summary className="block">
                  <div>
                    <div className="prose max-w-none group-open:hidden">
                      <p>{fooddetails.description}</p>
                      <p className="mt-5 text-lg font-bold">Ingredients</p>
                      {ingredient?.map((element) => {
                        return <Ingredient element={element} />;
                      })}
                    </div>
                  </div>
                </summary>
              </details>
              <div className="flex mt-8">
                <Link to={"/menu"}>
                  <button className="block px-5 py-3 text-xs font-medium text-white bg-amber-400 rounded hover:bg-amber-500">
                    Back to Menu
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DetailsPage;
