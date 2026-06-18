import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { FoodContextProvider } from "./context/FoodFormContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <FoodContextProvider>
      <App />
    </FoodContextProvider>
  </ThemeProvider>,
);
