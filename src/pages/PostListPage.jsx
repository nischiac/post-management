import PostList from "../components/PostList";

function PostListPage({ posts, setPosts }) {
  return <PostList posts={posts} setPosts={setPosts} />;
}

export default PostListPage;
