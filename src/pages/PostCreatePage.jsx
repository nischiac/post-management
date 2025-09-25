import PostForm from "../components/PostForm";

function PostCreatePage({ setPosts }) {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  return (
    <div>
      <h2>Create New Post</h2>
      <PostForm setPosts={setPosts} posts={posts} />
    </div>
  );
}

export default PostCreatePage;
