import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ExpenseTracker.css";

const API = "http://localhost:5500/api/expense";

const ExpenseTracker = () => {
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");
  const [day, setDay] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Fetch Expenses
  const getExpenses = async () => {
    try {
      const res = await axios.get(API);
      setExpenses(res.data.expenses);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getExpenses();
  }, []);

  // Handle Date
  const handleDate = (e) => {
    const value = e.target.value;
    setDate(value);

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    setDay(days[new Date(value).getDay()]);
  };

  // Add Expense
  const addExpense = async () => {
    if (!product || !price || !date) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(API, {
        product,
        price,
        date,
        day,
      });

      setProduct("");
      setPrice("");
      setDate("");
      setDay("");

      getExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Expense
  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      getExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  // Group by Month
  const groupedExpenses = expenses.reduce((acc, item) => {
    const month = new Date(item.date).toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    if (!acc[month]) {
      acc[month] = [];
    }

    acc[month].push(item);

    return acc;
  }, {});

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Product Name"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={handleDate}
        />

        <input
          type="text"
          value={day}
          readOnly
          placeholder="Day"
        />

        <button onClick={addExpense}>
          Add Expense
        </button>
      </div>  
          {Object.keys(groupedExpenses).map((month) => {
        const total = groupedExpenses[month].reduce(
          (sum, item) => sum + Number(item.price),
          0
        );

        return (
          <div key={month} className="month-section">
            <h2>
              {month} - Total: Rs. {total}
            </h2>

            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Date</th>
                  <th>Day</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {groupedExpenses[month].map((item) => (
                  <tr key={item._id}>
                    <td>{item.product}</td>
                    <td>Rs. {item.price}</td>
                    <td>
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                    <td>{item.day}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteExpense(item._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
};

export default ExpenseTracker;