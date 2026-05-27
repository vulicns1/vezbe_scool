import { BrowserRouter, Routes, Route, Link } from "react-router";
import CommentDetails from "./components/CommentDetails";
import Comments from "./components/Comments";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li>
            <Link to="/">All comments</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Comments />} />
        <Route path="/details/:id" element={<CommentDetails />} />
      </Routes>
    </BrowserRouter>
  );
}



