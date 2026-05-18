import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addItems,
  removeItems,
} from "./store/slices/ElectronicsSlice";

function App() {
  const data = useSelector((state) => state.Electronics.items);

  const dispatch = useDispatch();

  function addItemsSlice() {
    dispatch(addItems("Fridge"));
  }

  function removeItemsToSlice() {
    dispatch(removeItems());
  }

  return (
    <div>
      <h1>Electronics Items</h1>

      {
        data.map((item, index) => (
          <h2 key={index}>{item}</h2>
        ))
      }

      <button onClick={addItemsSlice}>
        Add Items
      </button>

      <button onClick={removeItemsToSlice}>
        Remove Items
      </button>
    </div>
  );
}

export default App;