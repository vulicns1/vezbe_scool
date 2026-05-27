import { useState, useEffect } from "react";
import axios from "axios";
import Loader from "./Loader";
import { useNavigate } from "react-router";

export default function Comments() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        getComments();
    }, []);

    const getComments = async () => {
        console.log("getComments");
        const url = "https://jsonplaceholder.typicode.com/comments";

        const response = await axios.get(url);
        setComments(response.data);
        setLoading(false);
    };

    const handleClickDetails = (id) => {
        console.log("handleClickDetails ", id);
        navigate(`/details/${id}`);
    };

    if (loading) {
        return
        <Loader />;
    }

    return (
        <div className="comments-container">
            <h2>Pregled komentara</h2>

            {comments.map((comment) => {
                return (
                    <div
                        onClick={() => handleClickDetails(comment.id)}
                        className="comment"
                        key={comment.id}>
                        <h4>Id: {comment.id}</h4>
                        <p>{comment.name}</p>
                    </div>
                );

            })}


        </div>
    );
}

// Prikazati podatke sa url: https://jsonplaceholder.typicode.com/comments
// Prikazati id (h4), name (p)
// Dodati Loader