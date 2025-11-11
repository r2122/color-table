"use client";
import React, { useState, useEffect } from "react";

export default function DataForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
    color: "#000000",
  });

  const [dataList, setDataList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [coloredRows, setColoredRows] = useState([]); 

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("dataList")) || []; 
    setDataList(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("dataList", JSON.stringify(dataList));
  }, [dataList]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updatedList = [...dataList];
      updatedList[editIndex] = formData;
      setDataList(updatedList);
      setEditIndex(null);
    } else {
      setDataList([...dataList, formData]);
    }

    setFormData({
      name: "",
      email: "",
      age: "",
      city: "",
      color: "#000000",
    });
  };

  const handleEdit = (index) => {
    setFormData(dataList[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedList = dataList.filter((_, i) => i !== index);
    setDataList(updatedList);
  };

  const handleColorRow = (index) => {
    // Toggle the color fill for that row
    if (coloredRows.includes(index)) {
      setColoredRows(coloredRows.filter((i) => i !== index));
    } else {
      setColoredRows([...coloredRows, index]);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Task Form</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="color"
          name="color"
          value={formData.color}
          onChange={handleChange}
          style={styles.colorPicker}
        />
        <button type="submit" style={styles.submitBtn}>
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      {dataList.length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>City</th>
              <th>Color</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {dataList.map((item, index) => (
              <tr
                key={index}
                style={{
                  backgroundColor: coloredRows.includes(index)
                    ? item.color
                    : item.color + "33",
                  color: coloredRows.includes(index) ? "#fff" : "#000",
                  transition: "0.3s",
                }}
              >
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.age}</td>
                <td>{item.city}</td>
                <td>
                  <div
                    style={{
                      width: "25px",
                      height: "25px",
                      backgroundColor: item.color,
                      borderRadius: "50%",
                      border: "1px solid #000",
                      margin: "auto",
                    }}
                  ></div>
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleColorRow(index)}
                    style={styles.clickBtn}
                  >
                    {coloredRows.includes(index) ? "Unfill" : "Click Me"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ marginTop: "20px" }}>No data added yet.</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "850px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    flex: "1 1 45%",
  },
  colorPicker: {
    width: "50px",
    height: "40px",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse",
    textAlign: "center",
  },
  editBtn: {
    marginRight: "5px",
    padding: "5px 10px",
    backgroundColor: "#ffc107",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
    marginRight: "5px",
    padding: "5px 10px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  clickBtn: {
    padding: "5px 10px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
