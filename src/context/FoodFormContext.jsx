import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const FoodContext = createContext();

const API = "https://6a2d55342edd4cb330d10626.mockapi.io/api/f1/foods";

export const FoodContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [foods, setFoods] = useState([]);
  const [editingFoodId, setEditingFoodId] = useState(null);

  const addFood = (food) => {
    setFoods([...foods, food]);
  };

  const handleEdit = (food) => {
    setFname(food.name);
    setFprice(food.price);
    setFdesc(food.description);
    setEditingFoodId(food.id || food._id);
  };

  
  const fetchFoods = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API);

      setFoods(response.data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);

      setFoods((prevFoods) => prevFoods.filter((food) => food.id !== id));

      notify("Food deleted successfully", "success");
    } catch (error) {
      notify("Error deleting food:", "error");
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const notify = (msg) => toast(msg);
  return (
    <FoodContext.Provider
      value={{
        API,
        foods,
        addFood,
        notify,
        handleDelete,
        fetchFoods,
        setFoods,
        editingFoodId,
        setEditingFoodId,
        handleEdit,
        loading,
        error,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
};

export default FoodContext;
