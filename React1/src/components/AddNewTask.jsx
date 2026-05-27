import { useState } from "react";

export default function AddNewTask(props) {
    const [inputValue, setInputValue] = useState("");

    const handleClick = () => {
        if (inputValue.trim().length > 0) {
            console.log("handleClick");
            props.addNewTask(inputValue);
            // Reset input
            setInputValue("");
        } else {
            alert("Please enter some task");
        }
    };

    return (
        <div className="todo-input-container">
            <input type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} />
            <input type="button"
                className="btn"
                onClick={handleClick}
                value="Add task" />
        </div>
    );
}