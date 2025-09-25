import { useParams, useNavigate } from "react-router-dom";

function PostViewPage({ posts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find((p) => p.id === id);
  if (!post) return <p>Post not found!</p>;

  return (
    <div className="card p-3 shadow-sm">
      <h2>{post.title}</h2>
      <p className="text-muted">
        By {post.author} | Created: {new Date(post.createdAt).toLocaleString()} | Updated: {new Date(post.updatedAt).toLocaleString()}
      </p>
      <p>{post.content}</p>
      <div className="mb-3">
        {post.tags.map((tag, index) => (
          <span key={index} className="badge bg-secondary me-1">{tag}</span>
        ))}
      </div>
      <button className="btn btn-outline-primary" onClick={() => navigate(-1)}>Back to List</button>
    </div>
  );
}

export default PostViewPage;
