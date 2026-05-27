import { DeleteOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import { useState } from "react";

export default function TodoList(props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskIndex, setTaskIndeks] = useState(null);

    const handleClick = (index) => {
        console.log("handleClick ", index);
        props.deleteTask(index);
    };

    const showModal = (index) => {
        console.log("showModal");
        setIsModalOpen(true);
        setTaskIndeks(index);
    };

    const handleOk = () => {
        props.deleteTask(taskIndex);
        // Close modal
        setIsModalOpen(false);
    };



    console.log(props);
    return (
        <ul className="todo-list">
            {props.todoList.map((todo, i) => {
                return (
                    <li key={i}>
                        {todo}
                        <DeleteOutlined
                            // onClick={() => handleClick(i)}
                            onClick={() => showModal(i)}
                            className="delete-icon" />
                    </li>
                );
            })}
            <Modal
                title="Delete task"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={() => setIsModalOpen(false)}
            >
                <p>Are you sure you want to delete task?</p>
            </Modal>
        </ul>
    );
}