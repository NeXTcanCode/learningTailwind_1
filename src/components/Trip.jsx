import { useState } from "react";
import Table from "./Table";
import {
  handleEachItemEdit,
  handleEachItemDelete,
} from "../utils/handleFunction";

function Trip() {
  const [items, setItems] = useState([]);
  const [selectItem, setSelectItem] = useState(1);
  const [inputItem, setInputItem] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function handleSelectItem(p) {
    console.log(p.target.value);
    setSelectItem(function (prev) {
      return Number(p.target.value);
    });
  }
  function handleInputChange(p) {
    setInputItem(function (prev) {
      return p.target.value;
    });
  }

  function handleSubmit() {
    if (!inputItem.trim()) return;

    setItems((prev) => {
      if (editIndex === null) {
        return [...prev, { name: inputItem, quantity: selectItem }];
      } else {
        const updatedArr = [...prev];
        updatedArr[editIndex] = { name: inputItem, quantity: selectItem };
        return updatedArr;
      }
    });

    setInputItem("");
    setSelectItem(1);
    setEditIndex(null);
  }

  function handleDelete(indexToBeDeleted) {
    setItems(function (prev) {
      return handleEachItemDelete(prev, indexToBeDeleted);
    });
  }

  function handleEdit(index, item) {
    setEditIndex(index);
    setInputItem(item.name);
    setSelectItem(item.quantity);
  }

  console.log("what is items", items);

  return (
    <>
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4 my-10">
        <h3 className="p-4 bg-gray-100">what do you need for the trip</h3>
        <select
          name="item"
          id="item_id"
          className="p-4 border rounded"
          value={selectItem}
          onChange={(e) => {
            handleSelectItem(e);
          }}
        >
          {[...Array(20)].map((_, index) => (
            <option key={index} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="items"
          className="p-4 border rounded"
          value={inputItem}
          onChange={(e) => {
            handleInputChange(e);
          }}
        />
        <button
          type="submit"
          className="p-4 bg-blue-500 text-white rounded"
          onClick={(e) => {
            handleSubmit(e);
          }}
        >
          submit
        </button>
      </div>
      <Table
        itemArray={items}
        onDelete={handleDelete}
        onEdit={handleEdit}
      ></Table>
    </>
  );
}
export default Trip;
