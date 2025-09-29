import React, { useState } from "react";

export const TOdo = () => {
  const [formData, setFormData] = useState([]);   // array of objects
  const [inputValue, setInputValue] = useState(""); 
  const [editIndex, setEditIndex] = useState(null); // track which index is being edited

  function handleChange(e) {
    setInputValue(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!inputValue.trim()) return; // prevent empty values

    if (editIndex !== null) {
      // update existing name
      const updatedData = [...formData];
      updatedData[editIndex] = { name: inputValue };
      setFormData(updatedData);
      setEditIndex(null); // reset after editing
    } else {
      // add new object
      setFormData([...formData, { name: inputValue }]);
    }

    setInputValue(""); // clear input
  }

  function handleEdit(index) {
    setInputValue(formData[index].name); // load old value into input
    setEditIndex(index); // mark which item to edit
  }

  function handleDelete(index) {
    const updatedData = formData.filter((_, i) => i !== index);
    setFormData(updatedData);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Enter name"
        />
        <button type="submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <h3>Stored Names:</h3>
      <ul>
        {formData.map(({ name }, index) => (
          <li key={index}>
            {name}{" "}
            <button type="button" onClick={() => handleEdit(index)}>
              Edit
            </button>{" "}
            <button type="button" onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};
