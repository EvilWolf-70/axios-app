import { useContext, useState } from "react";
import "./App.css";
import FoodForm from "./components/ui/FoodForm";
import FoodCard from "./components/ui/FoodCard";
import Toaster from "./components/sharded/Toaster";
import Header from "./components/ui/Header";
import ThemeContext from "./context/ThemeContext";

function App() {

  const { theme  } = useContext(ThemeContext)
  const MainStyle ={
   
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#1a1a1a',
    color: theme === 'light' ? '#333' : '#fff',
  }
  return (
    <>
    <Header/>
      <main style={MainStyle}>
        <div className="container">
          <div className="card">
            <div className="left-section">
              <h1>🍔 Update Food</h1>
              <p>Edit your menu item details easily.</p>

              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
                alt="Pizza"
              />
            </div>

            <div className="right-section">
              <h2>Food Information</h2>
              <FoodForm />
            </div>
          </div>

          <div className="card-list">
            <h2>Food List</h2>

            <div className="">
              <FoodCard />
            </div>
          </div>
        </div>
      </main>
      <Toaster />
    </>
  );
}

export default App;
