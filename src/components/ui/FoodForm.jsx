import { React, useState, useContext, useEffect } from "react";
import Button from "../sharded/Button";
import FoodContext from "../../context/FoodFormContext";
import axios from "axios";

const FoodForm = () => {
  const [fname, setFname] = useState("");
  const [fprice, setFprice] = useState("");
  const [fdesc, setFdesc] = useState("");

  const {
    API,
    addFood,
    foods,
    notify,
    setFoods,
    setEditingFoodId,
    editingFoodId,
  } = useContext(FoodContext);

  useEffect(() => {
    if (editingFoodId && foods) {
      const currentFood = foods.find(
        (item) => (item.id || item._id) === editingFoodId,
      );
      if (currentFood) {
        setFname(currentFood.name);
        setFprice(currentFood.price);
        setFdesc(currentFood.description);
      }
    } else {
      resetForm();
    }
  }, [editingFoodId, foods]);

  const resetForm = () => {
    setFname("");
    setFprice("");
    setFdesc("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const foodData = {
      name: fname,
      price: fprice,
      description: fdesc,
    };

    try {
      if (editingFoodId) {
        const response = await axios.put(`${API}/${editingFoodId}`, foodData);

        setFoods(
          foods.map((item) =>
            item.id === editingFoodId ? response.data : item,
          ),
        );
        notify("Exist food updated", "success");

        setEditingFoodId(null);
      } else {
        const response = await axios.post(API, foodData);

        addFood(response.data);

        notify("Food added", "success");
      }
      resetForm();
    } catch (error) {
      notify("Failed to add food. Please try again");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Food Name</label>
        <input
          type="text"
          value={fname}
          onChange={(e) => setFname(e.target.value.trimStart())}
          placeholder="Enter Your Food"
        />
      </div>

      {/* <div className="form-group">
        <label>Category</label>
        <select>
          <option>Pizza</option>
          <option>Burger</option>
          <option>Drinks</option>
          <option>Dessert</option>
        </select>
      </div> */}

      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          value={fprice}
          onChange={(e) => setFprice(e.target.value)}
          placeholder="Price"
        />
      </div>

      {/* <div className="form-group">
        <label>Image URL</label>
        <input type="text" placeholder="http://www.exampleimage.com/" />
      </div> */}

      <div className="form-group">
        <label>Description</label>
        <textarea
          rows="4"
          value={fdesc}
          onChange={(e) => setFdesc(e.target.value.trimStart())}
          placeholder="Thoughts"
        ></textarea>
      </div>

      <Button type="submit" classlist="custom-btn" isDisabled={!fname || !fprice || !fdesc}>
        {editingFoodId ? "Update Food Item" : "Add Food Item"}
      </Button>
    </form>
  );
};

export default FoodForm;
