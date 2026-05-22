const express = require("express");
const cors = require("cors");
const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

let blogData = [
  {
    id: 1,
    title: "Triết học Mác LêNin",
    author: "Việt",
  },
  {
    id: 2,
    title: "Toán học đại cương",
    author: "Thụ",
  },
  {
    id: 3,
    title: "Lập trình web",
    author: "Huy",
  },
  {
    id: 4,
    title: "Lập trình Android",
    author: "Nam",
  },
  {
    id: 5,
    title: "Lập trình iOS",
    author: "Huy",
  },
];

app.get("/blogs", (req, res) => {
  return res.status(200).json({
    blogs: blogData,
  });
});

app.post("/blogs", (req, res) => {
  const { title, author } = req.body;

  const newBlog = {
    id: blogData.length + 1,
    title,
    author,
  };
  const newBlogData = {
    blogs: [...blogData, newBlog],
  };

  return res.status(200).json({
    blogs: newBlogData,
  });
});

app.put("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const updatedBlog = {
    id: id,
    title,
    author,
  };

  const newBlogData = {
    blogs: blogData.map((blog) => (blog.id === id ? updatedBlog : blog)),
  };

  return res.status(200).json({
    blogs: newBlogData,
  });
});

app.delete("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const newBlogData = {
    blogs: blogData.filter((blog) => blog.id !== id),
  };

  return res.status(200).json({
    blogs: newBlogData,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
