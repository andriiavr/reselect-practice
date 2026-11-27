import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";

const state = {
  products: [
    {
      id: 1,
      name: "t-shirt-1",
      price: 12,
      brand: "nike",
      category: "t-shirts",
    },
    {
      id: 2,
      name: "t-shirt-2",
      price: 10,
      brand: "nike",
      category: "t-shirts",
    },
    {
      id: 3,
      name: "shorts-1",
      price: 18,
      brand: "levis",
      category: "shorts",
    },
    {
      id: 4,
      name: "trouser-1",
      price: 20,
      brand: "adidas",
      category: "trousers",
    },
  ],
  filter: "t-shirts"
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={state}>
      <App />
    </Provider>
  </StrictMode>,
);
