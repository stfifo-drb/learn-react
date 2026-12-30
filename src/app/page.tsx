import { mockUsers, mockPosts } from "../data/mock";

// 맨 처음 게시판

export default function App() {


  const postItems = mockPosts.map((post) => {
    const writer = mockUsers.find(
      (user) => user.id === post.id
      // post에는 user id만 있어서 mockUsers.find 해야됨
    );
    return (
      <tr key={post.id}>
        <td>{post.id}</td>
        <td className="post-title">{post.title}</td>
        <td>{writer ? writer.name : post.id}</td>
        <td>{post.created_at}</td>
      </tr>
    );
  });

  return (
    <section>
      <h2 className="title-font">게시판 목록</h2>

      <div className="board-toolbar">
        <input type="text" className="search-input">
        </input>
      </div>

      <table className="board-table">
        <thead>
          <tr>
            <th className="col-id">번호</th>
            <th className="col-title">제목</th>
            <th className="col-author">작성자</th>
            <th className="col-date">날짜</th>
          </tr>
        </thead>
        <tbody>{postItems}</tbody>
      </table>

      <div className="board-bottom">
        <button type="button" className="btn-write">글쓰기</button>
      </div>
    </section>
  );
}