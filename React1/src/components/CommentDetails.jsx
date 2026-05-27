import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loader from "./Loader";

export default function CommentDetails() {

    const [details, setDetails] = useState(null); // kada imamo objekat stavljamo null
    const [loading, setLoading] = useState(true);

    const params = useParams();
    console.log(params);

    useEffect(() => {
        getCommentDetails();
    }, []);

    const getCommentDetails = async () => {
        const url = `https://jsonplaceholder.typicode.com/comments/${params.id}`;
        const response = await axios.get(url);
        setDetails(response.data);
        setLoading(false);
    };

    if (loading) {
        return
        <Loader />;
    }

    return (
        <div className="comments-container">
            <h2>Comment details</h2>

            <p><b>Id:</b> {details.id}</p>
            <p><b>Name:</b> {details.name}</p>
            <p><b>Email:</b> {details.email}</p>
            <p><b>Body:</b> {details.body}</p>
        </div>
    );
}

// Prikazati: id, name, email, body (p)
// Dodati Loader

