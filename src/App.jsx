import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PostListPage from "./pages/PostListPage";
import PostCreatePage from "./pages/PostCreatePage";
import PostEditPage from "./pages/PostEditPage";
import PostViewPage from "./pages/PostViewPage";

// Seed posts for initial load
const seedPosts = [
  {
    id: "1",
    title: "Getting Started with React",
    author: "Nischitha",
    content: "React makes it painless to create interactive UIs.",
    tags: ["react", "frontend"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Understanding JavaScript Closures",
    author: "Piyush",
    content: "Closures are a powerful feature in JS...",
    tags: ["javascript", "concepts"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function App() {
  const [posts, setPosts] = useState([]);

  // Load posts from localStorage or seed
  useEffect(() => {
    const saved = localStorage.getItem("posts");
    if (saved) {
      setPosts(JSON.parse(saved));
    } else {
      setPosts(seedPosts);
      localStorage.setItem("posts", JSON.stringify(seedPosts));
    }
  }, []);

  // Save to localStorage when posts change
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  return (
    <Router>
      <div className="container mt-4">
        {/* Navigation */}
        <nav className="mb-4 d-flex gap-3">
          <Link to="/" className="btn btn-outline-primary">
            All Posts
          </Link>
          <Link to="/posts/new" className="btn btn-primary">
            Create Post
          </Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<PostListPage posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/new" element={<PostCreatePage setPosts={setPosts} />} />
          <Route path="/posts/:id/edit" element={<PostEditPage posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/:id" element={<PostViewPage posts={posts} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
