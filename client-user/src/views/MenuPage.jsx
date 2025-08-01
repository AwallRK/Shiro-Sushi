import React from "react";
import Navbar from "../Components/Navbar";
import appetizer from "../assets/appetizer.png";
import sashimi from "../assets/sashimi.png";
import gunkan from "../assets/gunkan.png";
import makimono from "../assets/makimono.png";
import nigiri from "../assets/nigiri.png";
import ricebowl from "../assets/ricebowl.png";
import fried from "../assets/fried.png";
import grill from "../assets/grill.png";
import bento from "../assets/bento.png";
import dessert from "../assets/dessert.png";
import drink from "../assets/drink.png";
import FoodCard from "../Components/FoodCard";
import fetchAllFood from "../store/actions/fetchFood";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

function MenuPage() {
  const dispatch = useDispatch();
  const result = useSelector((state) => {
    return state.foods;
  });

  const [filter, setFilter] = useState(0);
  const [filteredFoods, setFilteredFoods] = useState([]);

  useEffect(() => {
    dispatch(fetchAllFood());
  }, []);

  const foods = result;

  useEffect(() => {
    if (filter == 0) {
      setFilteredFoods(foods);
    } else {
      const tempFilteredFoods = foods.filter((el) => el.categoryId == filter);
      setFilteredFoods(tempFilteredFoods);
    }
  }, [filter, foods]);
  console.log(filteredFoods);
  return (
    <div>
      <Navbar />
      <div className="bg-gray-50 w-full h-[60px]"></div>
      <div className="text-center">
        <p className="text-5xl text-yellow-800 font-semibold">Menu</p>
      </div>
      <div className="flex mt-10 gap-2 justify-center">
        <div className=" w-[20%] h-[600px] rounded py-8">
          <ul>
            <li className="flex ml-3 mt-4 border-b border-slate-900">
              <img src={appetizer} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(1);
                }}
                className="mt-2"
              >
                {" "}
                <span>APPETIZER</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={sashimi} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(2);
                }}
                className="mt-2"
              >
                {" "}
                <span>SASHIMI</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={gunkan} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(3);
                }}
                className="mt-2"
              >
                {" "}
                <span>GUNKAN</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={makimono} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(4);
                }}
                className="mt-2"
              >
                {" "}
                <span>MAKIMONO</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={nigiri} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(5);
                }}
                className="mt-2"
              >
                {" "}
                <span>NIGIRI</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={ricebowl} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(6);
                }}
                className="mt-2"
              >
                {" "}
                <span>RICE & NOODLE</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={fried} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(7);
                }}
                className="mt-2"
              >
                {" "}
                <span>FRIED</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={grill} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(8);
                }}
                className="mt-2"
              >
                {" "}
                <span>GRILL</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={bento} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(9);
                }}
                className="mt-2"
              >
                {" "}
                <span>BENTO</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={dessert} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(10);
                }}
                className="mt-2"
              >
                {" "}
                <span>DESSERT</span>{" "}
              </a>
            </li>
            <li className="flex ml-3 mt-2 border-b border-slate-900">
              <img src={drink} alt="" className="w-[40px] h-[40px]" />
              <a
                href="#"
                onClick={(e) => {
                  setFilter(11);
                }}
                className="mt-2"
              >
                {" "}
                <span>DRINK</span>{" "}
              </a>
            </li>
          </ul>
        </div>
        <div className=" w-[70%] h-[600px]">
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filteredFoods.map((food) => {
              return <FoodCard food={food} key={food.id} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuPage;
