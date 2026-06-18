import React from "react";
import { useContext } from "react";
import FoodContext from "../../context/FoodFormContext";
import Button from "../sharded/Button";

const FoodCard = () => {
  const { foods, loading, handleDelete, setEditingFoodId, error } =
    useContext(FoodContext);

  if (loading) return <p>Loading delicious food...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      {foods.map((food, index) => (
        <div key={index} className="food-card">
          <h3>{food.name}</h3>
          <p>{food.description}</p>
          <span>${food.price}</span>

          <div className="card-actions">
            <Button
              classlist="btn-edit"
              onClick={() => setEditingFoodId(food.id || food._id)}
            >
              {" "}
              Edit
            </Button>
            <Button
              classlist="btn-delete"
              onClick={() => handleDelete(food.id || index)}
            >
              {" "}
              Delete
            </Button>
          </div>
        </div>
      ))}
    </>
  );
};

export default FoodCard;
