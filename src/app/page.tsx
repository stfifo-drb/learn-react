import { mockUsers, mockPosts } from "../data/mock";

export default function App() {
  const posts = mockPosts.map(post =>
    <li key={post.id}>
      <p><b>created_at:</b> {post.created_at}</p>
      <p>{post.content}</p>
    </li>
  );
  return (
    <div>
      <h1>post</h1>
      <ul>{posts}</ul>
    </div>
  );
}