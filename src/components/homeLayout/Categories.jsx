import React, { use } from "react";
import { NavLink } from "react-router";
const categoriesPromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categories = use(categoriesPromise);
  


  return (
    <div>
      <h1 className="font-bold">All categories ({categories.length})</h1>
      <div className="grid grid-cols-1 ">
        {categories.map((category) => (
          <NavLink key={category.id} className="btn bg-base-100 hover:bg-base-200 mt-3 text-accent"
          to={`/category/${category.id}`}>{category.name}</NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
