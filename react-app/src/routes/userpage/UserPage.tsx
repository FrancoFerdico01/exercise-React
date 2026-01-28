import { useEffect, useState } from "react";
import "./userPage.css";
import Sidebar from "../../components/sidebar/Sidebar";
import { UserContext } from "../../components/navbar/Navbar";
import { useContext } from "react";

const UserPage = () => {
  const [error, setError] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  type Post = { title: string; body: string };

  const [newPosts, setNewPosts] = useState<Post[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const users = useContext(UserContext);

  if (!users) throw new Error("UserContext missing");

  const { user, setUser } = users;

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value);
  }

  function handleAddPost() {
    if (!inputValue.trim()) return;
    const newPost: Post = { title: "Nuovo post", body: inputValue };
    setNewPosts([newPost, ...newPosts]);
    setInputValue("");
  }

  useEffect(() => {
    async function fetchUser() {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          throw new Error("Utente non loggato");
        }

        const res = await fetch("https://dummyjson.com/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Token non valido");
        }

        const data = await res.json();

        const postsRes = await fetch("https://dummyjson.com/posts");
        const postsData = await postsRes.json();
        const posts = postsData.posts;

        const userPosts = posts.filter(
          (post: { id: number }) => post.id === data.id,
        );

        const formattedPosts: Post[] = userPosts.map(
          (post: { title: string; body: string }) => ({
            title: post.title,
            body: post.body,
          }),
        );

        setPosts(formattedPosts);
        setUser(data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err.message);
      }
    }

    fetchUser();
  }, [setUser]);

  if (error) return <p>{error}</p>;
  if (!user)
    return (
      <div className="loader">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    );

  return (
    <div className="UserPage">
      <Sidebar setUser={setUser} />
      <div className="userpage-content">
        <div className="userpage-container">
          <div className="userPage-header">
            <img src={user.image} alt={user.username} width={80} />
            <h1>
              {user.firstName} {user.lastName}
            </h1>
          </div>
          <div className="userPage-info">
            <p>
              <strong>User:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
          </div>
        </div>
        <div className="userpage-post-area">
          <label htmlFor="">Ciao {user.firstName}, cosa pensi oggi?</label>
          <div className="userpage-input-area">
            <input
              placeholder="Facci sapere che pensi..."
              type="text"
              className="userpage-input"
              value={inputValue}
              onChange={handleInputChange}
            />
            <button className="userpage-input-btn" onClick={handleAddPost}>
              Posta
            </button>
          </div>
          <div className="user-posts">
            {[...newPosts, ...posts].map((post, index) => (
              <div key={index} className="user-post">
                <h1>{post.title}</h1>
                <p>{post.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
