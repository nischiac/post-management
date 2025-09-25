import { useParams } from "react-router-dom";
import PostForm from "../components/PostForm";

function PostEditPage({ posts, setPosts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  if (!post) return <p>Post not found!</p>;

  return (
    <div>
      <h2>Edit Post</h2>
      <PostForm post={post} setPosts={setPosts} posts={posts} />
    </div>
  );
}

export default PostEditPage;
