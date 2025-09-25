import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

function PostForm({ post = null, setPosts, posts }) {
  const [title, setTitle] = useState(post?.title || "");
  const [author, setAuthor] = useState(post?.author || "");
  const [content, setContent] = useState(post?.content || "");
  const [tags, setTags] = useState(post?.tags?.join(",") || "");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || content.length < 10) {
      alert("Please fill all fields. Content must be at least 10 characters.");
      return;
    }

    if (post) {
      // Edit
      const updatedPost = {
        ...post,
        title,
        author,
        content,
        tags: tags.split(",").map((t) => t.trim()),
        updatedAt: new Date().toISOString(),
      };
      setPosts(posts.map((p) => (p.id === post.id ? updatedPost : p)));
    } else {
      // Create
      const newPost = {
        id: uuidv4(),
        title,
        author,
        content,
        tags: tags.split(",").map((t) => t.trim()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setPosts([...posts, newPost]);
    }

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Author</label>
        <input className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Content</label>
        <textarea className="form-control" rows="5" value={content} onChange={(e) => setContent(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label className="form-label">Tags (comma separated)</label>
        <input className="form-control" value={tags} onChange={(e) => setTags(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-success">{post ? "Update Post" : "Save Post"}</button>
    </form>
  );
}

export default PostForm;
