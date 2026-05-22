import logo from "./logo.svg";
import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);

  async function actionGetAllPosts() {
    try {
      const response = await axios.get("http://localhost:8000/blogs");
      const data = response.data;

      if (data.blogs) {
        setPosts(data.blogs);
      }
    } catch (err) {
      console.log("Đã có lỗi xảy ra: ", err?.message);
    }
  }

  useEffect(() => {
    actionGetAllPosts();
  }, []);

  return (
     <div>
      <h1>Danh sách các bài viết</h1>
      <ul>
        {posts.length &&
          posts.map((post) => <li key={post.id}>{post.title}</li>)}
      </ul>


    </div>
  );
}

export default App;
