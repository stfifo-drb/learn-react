import { mockUsers, mockPosts } from "../data/mock";

export default function App() {
  const postItems = mockPosts.map(post =>
    <li key={post.id}>
      
    </li>
  );

  return (
    <div>
      <h1>post list</h1>
      <ul>{postItems}</ul>
    </div>
  );
}