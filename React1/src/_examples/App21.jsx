import { useState } from "react";
import AddNewTask from "./components/AddNewTask";
import TodoList from "./components/TodoList";
import { notification } from "antd";

export default function App() {
  const [todos, setTodos] = useState(["task 1", "task 2", "task 3"]);

  const addTask = (taskName) => {
    const taskExists = todos.includes(taskName);
    console.log("task check ", taskExists);
    console.log("addTask ", taskName);

    if (!taskExists) {
      const todoList = todos.slice();
      // todoList.push(taskName); // dodaje na kraj niza
      todoList.unshift(taskName); // dodaje na pocetak niza
      setTodos(todoList);
      notification.success({
        title: "Success",
        description: "Task added!"
      });
    } else {
      notification.error({
        title: "Error",
        description: "Task already exists"
      });
    }
  };

  const deleteTask = (index) => {
    console.log("deleteTask ", index);
    const todoList = todos.slice();
    todoList.splice(index, 1);
    setTodos(todoList);
    notification.success({
      title: "Success",
      description: "Task deleted!"
    })
  };

  return (
    <div>
      <h2>Todo list</h2>
      <AddNewTask
        addNewTask={addTask} />
      <TodoList
        todoList={todos}
        deleteTask={deleteTask} />

    </div>
  );
}




