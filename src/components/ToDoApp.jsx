import React, { useState } from "react";

export default function ToDoApp() {

    const [todos, setTodos] = useState([]);
    const [userInput, setuserInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (userInput.trim() === "") {
            return;
        }

        const newTodo = {
            id: Math.random(),
            title: userInput
        };

        setTodos((prev) => [...prev, newTodo]);
        setuserInput("");
    };

    const handleDelete = (id) => {
        const filterToDO = todos.filter((element) => element.id !== id);
        setTodos(filterToDO);
    };

    return (
        <div>
            <h2>To do app example</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="input-el"
                    placeholder="To do"
                    value={userInput}
                    onChange={(e) => {
                        setuserInput(e.target.value);
                    }}
                />
                <button>Add Item</button>
            </form>

            {todos.length === 0 ? (
                <h3>Not Found</h3>
            ) : (
                <ul>
                    {todos.map((el) => (
                        <div key={el.id}>
                            <li>{el.title}</li>
                            <button onClick={() => handleDelete(el.id)}>
                                Delete Item
                            </button>
                        </div>
                    ))}
                </ul>
            )}
        </div>
    );
}