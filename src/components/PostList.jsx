import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostList({ posts = [], setPosts }) {
  const [search, setSearch] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 5;
  const navigate = useNavigate();

  // Filter posts by search + author
  const filteredPosts = (posts || []).filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) &&
      (authorFilter === "" || post.author === authorFilter)
  );

  // Pagination logic
  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  // Delete post
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      {/* Search + Filter */}
      <div className="d-flex mb-3 gap-2">
        <input
          type="text"
          placeholder="Search by title..."
          className="form-control"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
        <select
          className="form-select"
          value={authorFilter}
          onChange={(e) => {
            setAuthorFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Authors</option>
          {[...new Set((posts || []).map((p) => p.author))].map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      {/* Post cards */}
      {currentPosts.length > 0 ? (
        currentPosts.map((post) => (
          <div key={post.id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{post.title}</h5>
              <p className="text-muted">
                By {post.author} | {new Date(post.createdAt).toDateString()}
              </p>
              <p>{post.content.length > 80 ? post.content.substring(0, 80) + "..." : post.content}</p>
              <button
                className="btn btn-sm btn-primary me-2"
                onClick={() => navigate(`/posts/${post.id}/edit`)}
              >
                Edit
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(post.id)}>
                Delete
              </button>
              <button
                className="btn btn-sm btn-primary me-2" onClick={() => navigate(`/posts/${post.id}`)}>
               View
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No posts found.</p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-3">
          <ul className="pagination justify-content-center">
            {Array.from({ length: totalPages }, (_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export default PostList;
